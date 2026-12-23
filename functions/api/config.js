const DEFAULTS = {
  offers: [],
  offerImage: "",
  deliveryPhone: "01006760999",
  contact1: "الحاج خالد العباسي|01014969691",
  contact2: "أحمد كرم|01061906867",
  mapUrl: "https://maps.app.goo.gl/xZQP3p8Xy9PgwATi6",
  insta: "kiqef@instapay",
  vod1: "01014969691",
  vod2: "01068065558"
};

export async function onRequestGet({ env }) {
  const saved = await env.STORE.get("site_data", "json");
  return Response.json(saved || DEFAULTS, {
    headers: { "Cache-Control": "no-store" }
  });
}
