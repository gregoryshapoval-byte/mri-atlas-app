// The two legacy pages already handle ordinary ?from=region links.
// Older presacral links only supplied pelvisOrigin and otherwise fell back to knee.
const params = new URLSearchParams(location.search);
const from = params.get('from');
const sex = params.get('pelvisOrigin');
const back = document.querySelector('#originBack, #backRegion');
const marrow = document.getElementById('marrowLink');
if (from === 'bones') {
  back.href = 'region.html?area=bones';
  back.textContent = '‹ Кости и костный мозг';
  if (marrow) marrow.href = 'bone-marrow.html?from=bones';
} else if ((!from || from === 'pelvis') && (sex === 'male' || sex === 'female')) {
  back.href = 'region.html?area='+sex+'-pelvis';
  back.textContent = sex === 'male' ? '‹ Мужской таз' : '‹ Женский таз';
  if (marrow) marrow.href = 'bone-marrow.html?from=pelvis&pelvisOrigin='+sex;
}

if (params.get('tab252') === 'management' && document.getElementById('b282reference')) {
  document.getElementById('b282reference').open = true;
  document.getElementById('tab-management').click();
  document.getElementById('management').scrollIntoView();
}

if (from || sex) {
  const area = new URL(back.href).searchParams.get('area');
  for (const link of document.querySelectorAll('#infectionMarrow, #descriptionMarrow, #mimicsMarrow, #cystsMarrow, #cartilageMarrow, #primaryMarrow, #multipleMarrow, #spreadMarrow, #ssrMarrow, #ssrPractice, #guideMarrow, #protocolMarrow')) {
    const url = new URL(link.href);
    url.searchParams.set('from', area);
    link.setAttribute('href', url.pathname.split('/').pop()+url.search+url.hash);
  }
}

const normal = document.getElementById('normalMarrow');
if (normal && (from || sex)) {
  const area = new URL(back.href).searchParams.get('area');
  normal.href = 'bone-normal.html?from='+encodeURIComponent(area);
  document.getElementById('patternsMarrow').href = 'bone-patterns.html?from='+encodeURIComponent(area);
  document.getElementById('subchondralMarrow').href = 'bone-subchondral.html?from='+encodeURIComponent(area);
  document.getElementById('fracturesMarrow').href = 'bone-fractures.html?from='+encodeURIComponent(area);
  document.getElementById('edemaMarrow').href = 'bone-edema.html?from='+encodeURIComponent(area);
  document.getElementById('diffuseMarrow').href = 'bone-diffuse.html?from='+encodeURIComponent(area);
  document.getElementById('redMarrow').href = 'bone-red.html?from='+encodeURIComponent(area);
}
