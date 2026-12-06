const target = new URL(document.querySelector('#published').href);
target.search = location.search;
target.hash = location.hash;
location.replace(target.href);
