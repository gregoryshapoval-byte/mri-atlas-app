package ru.grigory.shoulderatlas;

import java.io.BufferedReader;
import java.io.FileNotFoundException;
import java.io.IOException;
import java.io.InputStream;
import java.io.InputStreamReader;
import java.nio.charset.StandardCharsets;
import java.util.Collections;
import java.util.HashMap;
import java.util.Map;

/** Resolve only the storage path. WebView keeps the requested URL, MIME type and frame ID. */
final class ImageAssets {
    interface Source {
        InputStream open(String name) throws IOException;
    }

    private final Source source;
    private volatile Map<String, String> aliases;

    ImageAssets(Source source) {
        this.source = source;
    }

    InputStream open(String name) throws IOException {
        if (name.endsWith(".jpg") || name.endsWith(".png") || name.endsWith(".webp") || name.endsWith(".svg")) {
            Map<String, String> index = aliases;
            if (index == null) index = load();
            name = index.getOrDefault(name, name);
        }
        return source.open(name);
    }

    // WebView can request the first few images concurrently on background threads.
    private synchronized Map<String, String> load() throws IOException {
        if (aliases != null) return aliases;
        InputStream stream;
        try {
            stream = source.open("atlas-image-aliases.tsv");
        } catch (FileNotFoundException absent) {
            // Gradle and the uncompressed development tree contain every logical file.
            return aliases = Collections.emptyMap();
        }
        Map<String, String> result = new HashMap<>();
        try (BufferedReader in = new BufferedReader(new InputStreamReader(stream, StandardCharsets.US_ASCII))) {
            for (String line; (line = in.readLine()) != null;) {
                int tab = line.indexOf('\t');
                if (tab <= 0 || tab == line.length() - 1) throw new IOException("Malformed image index");
                String target = line.substring(tab + 1);
                if (target.startsWith("/") || target.contains("..") || target.contains("\\")
                        || result.put(line.substring(0, tab), target) != null) {
                    throw new IOException("Invalid image alias");
                }
            }
        }
        return aliases = Collections.unmodifiableMap(result);
    }
}
