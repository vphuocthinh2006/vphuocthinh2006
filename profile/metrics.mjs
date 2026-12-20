// Skip the unfinished last day if no contribution has been recorded yet.
export function streaks(days) {
  let best = 0, current = 0, end = -1
  days.forEach(([,count],i) => {
    if (count) current++
    else if (i < days.length - 1) current = 0
    if (current > best) { best = current; end = i }
  })
  return {current, best, start: end - best + 1, end}
}

// Allocate leftover squares by largest remainder so the legend always totals 100%.
export function languages(sizes) {
  const sorted = Object.entries(sizes).filter(([,n]) => n > 0)
    .sort(([a,x],[b,y]) => y-x || a.localeCompare(b))
  const total = sorted.reduce((sum,[,n]) => sum+n, 0)
  if (!total) return []
  const top = sorted.filter(([name,n]) => name !== 'Other' && n*100 >= total).slice(0,4)
  const rest = total - top.reduce((sum,[,n]) => sum+n,0)
  if (rest) top.push(['Other',rest])
  const groups = top.map(([name,n]) => {
    const share = n * 100 / total
    return {name, pct: Math.floor(share), fraction: share % 1}
  })
  const left = 100 - groups.reduce((sum,g) => sum+g.pct,0)
  for (const g of [...groups].sort((a,b)=>b.fraction-a.fraction).slice(0,left)) g.pct++
  return groups.filter(g=>g.pct)
}
