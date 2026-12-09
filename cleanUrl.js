(function () {
    const {pathname, search, hash} = window.location;
let clean = pathname;


if (clean.endsWith("/index.html")) {
clean = clean.slice(0, -"index.html".length);
}
else if (clean.endsWith(".html")){
    clean = clean.slice(0,-".html".length);
}

if(clean !== pathname){
    window.history.replaceState({},"",clean + search + hash)

}
})();
