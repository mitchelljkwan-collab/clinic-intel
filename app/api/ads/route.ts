import { type NextRequest } from "next/server";

interface AdObject {
  id: string;
  page_name: string;
  ad_creative_body?: string;
  ad_creative_link_title?: string;
  ad_delivery_start_time?: string;
}

const MOCK_ADS: AdObject[] = [
  {
    id: "mock_001",
    page_name: "Perth Laser Clinic",
    ad_creative_body:
      "Tired of unwanted hair? Our advanced laser technology delivers permanent results on all skin types. Book a FREE consultation today and get 20% off your first treatment. Limited spots available this month.",
    ad_creative_link_title: "Book Your Free Consult",
    ad_delivery_start_time: "2024-04-10T00:00:00+0000",
  },
  {
    id: "mock_002",
    page_name: "Clear Skincare Clinics WA",
    ad_creative_body:
      "Achieve the clear, glowing skin you deserve. Our expert team of skin therapists use only the most advanced treatments — from LED therapy to medical-grade peels. New client special: $79 skin consultation.",
    ad_creative_link_title: "View Treatments",
    ad_delivery_start_time: "2024-05-01T00:00:00+0000",
  },
  {
    id: "mock_003",
    page_name: "The Cosmetic Lounge Perth",
    ad_creative_body:
      "Winter lip filler special is here 💉 Plump, natural-looking lips from $399. Our registered nurses deliver premium anti-wrinkle and filler results in a safe, clinical environment. DM to book.",
    ad_creative_link_title: "Book Now",
    ad_delivery_start_time: "2024-05-15T00:00:00+0000",
  },
];

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const q = searchParams.get("q") ?? "";
  const country = searchParams.get("country") ?? "AU";

  const token = process.env.META_ACCESS_TOKEN;

  if (!token) {
    return Response.json({
      ads: MOCK_ADS,
      total: MOCK_ADS.length,
      mock: true,
      error: "no_token",
      message: "META_ACCESS_TOKEN not configured",
    });
  }

  try {
    const url = new URL("https://graph.facebook.com/v19.0/ads_archive");
    url.searchParams.set("access_token", token);
    url.searchParams.set("search_terms", q);
    url.searchParams.set("ad_type", "ALL");
    url.searchParams.set("ad_reached_countries", country);
    url.searchParams.set(
      "fields",
      "id,ad_creative_bodies,ad_creative_link_titles,ad_delivery_start_time,page_name"
    );
    url.searchParams.set("limit", "20");

    const res = await fetch(url.toString());
    if (!res.ok) {
      const errText = await res.text();
      return Response.json(
        { ads: [], total: 0, error: "meta_api_error", message: errText },
        { status: 502 }
      );
    }

    const data = await res.json();

    const ads: AdObject[] = (data.data ?? []).map(
      (item: {
        id: string;
        page_name?: string;
        ad_creative_bodies?: string[];
        ad_creative_link_titles?: string[];
        ad_delivery_start_time?: string;
      }) => ({
        id: item.id,
        page_name: item.page_name ?? "Unknown",
        ad_creative_body: item.ad_creative_bodies?.[0],
        ad_creative_link_title: item.ad_creative_link_titles?.[0],
        ad_delivery_start_time: item.ad_delivery_start_time,
      })
    );

    return Response.json({ ads, total: ads.length });
  } catch (e) {
    const message = e instanceof Error ? e.message : String(e);
    return Response.json(
      { ads: [], total: 0, error: "fetch_error", message },
      { status: 500 }
    );
  }
}
