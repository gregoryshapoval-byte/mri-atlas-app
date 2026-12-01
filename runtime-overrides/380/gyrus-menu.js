export const corticalLobes = [4202,4203,4204,4205,4206,4207];

export function corticalLobeDetails(filters,lobe) {
 return filters.filter(filter=>filter.parent===lobe &&
  (filter.gyrus || filter.id===4441 || filter.id===4442));
}
