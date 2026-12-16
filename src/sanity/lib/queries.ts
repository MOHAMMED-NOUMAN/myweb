export const PROJECTS_QUERY = `
  *[_type == "project"] | order(order asc, _id asc) {
    _id,
    title,
    year,
    "url": coalesce(url, ""),
    "src": image.asset->url,
    description,
    "role": coalesce(role, [])
  }
`;