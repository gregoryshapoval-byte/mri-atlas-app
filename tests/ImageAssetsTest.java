package ru.grigory.shoulderatlas;

import java.io.*;
import java.nio.charset.StandardCharsets;
import java.nio.file.*;
import java.util.*;
import java.util.concurrent.*;
import java.util.concurrent.atomic.AtomicInteger;
import java.util.zip.*;

/** Exercise the production resolver against the actual ZIP or APK without Android stubs. */
public final class ImageAssetsTest {
    private static final String INDEX = "atlas-image-aliases.tsv";

    private static void compare(ImageAssets assets, Path root, String name) throws IOException {
        try (InputStream actual = assets.open(name)) {
            byte[] expected = Files.readAllBytes(root.resolve(name));
            byte[] data = new byte[expected.length];
            new DataInputStream(actual).readFully(data);
            if (actual.read() != -1 || !Arrays.equals(data, expected)) throw new IOException(name);
        }
    }

    public static void main(String[] args) throws Exception {
        Path root = Paths.get(args[1]);
        try (ZipFile zip = new ZipFile(args[0])) {
            AtomicInteger reads = new AtomicInteger();
            ImageAssets assets = new ImageAssets(name -> {
                if (INDEX.equals(name)) reads.incrementAndGet();
                ZipEntry entry = zip.getEntry("assets/" + name);
                if (entry == null) throw new FileNotFoundException(name);
                return zip.getInputStream(entry);
            });
            compare(assets, root, "index.html");
            if (reads.get() != 0) throw new AssertionError("Index read before first image");
            Set<String> names = new LinkedHashSet<>();
            try (BufferedReader in = new BufferedReader(new InputStreamReader(
                    zip.getInputStream(zip.getEntry("assets/" + INDEX)), StandardCharsets.US_ASCII))) {
                for (String line; (line = in.readLine()) != null;) {
                    String[] pair = line.split("\t");
                    if (zip.getEntry("assets/" + pair[0]) != null || zip.getEntry("assets/" + pair[1]) == null)
                        throw new AssertionError(line);
                    Collections.addAll(names, pair);
                }
            }
            ExecutorService pool = Executors.newFixedThreadPool(8);
            try {
                List<Callable<Void>> tasks = new ArrayList<>();
                for (String name : names) tasks.add(() -> { compare(assets, root, name); return null; });
                for (Future<Void> task : pool.invokeAll(tasks)) task.get();
            } finally {
                pool.shutdownNow();
            }
            if (reads.get() != 1) throw new AssertionError("Index reads: " + reads);
            try {
                assets.open("missing-image-for-test.jpg").close();
                throw new AssertionError("Missing image was substituted");
            } catch (FileNotFoundException expected) { }
            ImageAssets loose = new ImageAssets(name -> new FileInputStream(root.resolve(name).toFile()));
            compare(loose, root, names.iterator().next());
            System.out.println("PASS Java image paths: " + names.size() + ", 8 workers, 1 index read");
        }
    }
}
