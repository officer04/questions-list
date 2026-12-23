export function toPlainText(value: string) {
  const document = new DOMParser().parseFromString(value, 'text/html')
  document.querySelectorAll('br').forEach((element) => element.replaceWith('\n'))
  document.querySelectorAll('p, div, li').forEach((element) => element.append('\n'))
  return document.body.textContent?.trim() ?? ''
}
