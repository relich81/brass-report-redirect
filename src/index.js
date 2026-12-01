export default {
  async fetch(request) {
    const incoming = new URL(request.url);
    const target = new URL("https://brassreport.relich81.workers.dev");
    target.pathname = incoming.pathname;
    target.search = incoming.search;
    return Response.redirect(target.toString(), 301);
  }
};
