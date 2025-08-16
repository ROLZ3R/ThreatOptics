import dns from "dns/promises";

export async function lookupDomain(domain) {
  try {
    const ip = await dns.lookup(domain);
    return { domain, ip: ip.address };
  } catch {
    return { domain, error: "Unable to resolve" };
  }
}
