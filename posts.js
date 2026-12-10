const list = document.querySelector('#latest-posts, #post-list');
const postStatus = document.querySelector('.post-status');
const isHome = list.id === 'latest-posts';

function add(parent, tag, props) {
  const element = Object.assign(document.createElement(tag), props);
  parent.append(element);
  return element;
}

function showPost({ title, date, image, image_alt, body }) {
  const id = `${date}-${title}`.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  const card = add(list, 'li', {});
  if (date) {
    const [year, month, day] = date.split('-');
    const textContent = new Date(year, month - 1, day)
      .toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
    add(card, 'time', { dateTime: date, textContent });
  }
  const heading = add(card, 'h3', {});
  if (isHome) add(heading, 'a', { href: `news.html#${id}`, textContent: title });
  else heading.textContent = title;
  if (image) add(card, 'img', { src: image, alt: image_alt || '' });
  if (isHome) return;
  card.id = id;
  const template = Object.assign(document.createElement('template'), { innerHTML: body || '' });
  card.append(template.content);
}

fetch('data/posts.json')
  .then((response) => response.json())
  .then((posts) => {
    posts.sort((a, b) => (b.date || '').localeCompare(a.date || ''));
    if (posts.length) postStatus.remove();
    posts.slice(0, isHome ? 3 : posts.length).forEach(showPost);
    // The cards didn't exist when the browser first looked for the #id in the URL.
    if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
  })
  .catch(() => {
    postStatus.textContent = "Posts couldn't load. Try refreshing the page.";
  });
