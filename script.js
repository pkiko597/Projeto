function toggleMode() {
  const html = document.documentElement;

  if (html.classList.contains('light')) {
    html.classlist.remove('light');
  } else {
    html.classlist.add('light');
  }
}
