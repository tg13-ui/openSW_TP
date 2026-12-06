export const storageKey='footprints-trips-v1';
export function readTrips(storage){try{const value=JSON.parse(storage.getItem(storageKey));return Array.isArray(value)?value.filter(t=>t && typeof t.id==='string' && Array.isArray(t.stops) && Array.isArray(t.visited)):[]}catch{return []}}
export function toggle(trip,id){if(!trip.stops.includes(id))return trip;const visited=trip.visited.includes(id)?trip.visited.filter(x=>x!==id):[...trip.visited,id];return {...trip,visited,done:trip.done&&visited.length>0}}
export function complete(trip){return trip.visited.length?{...trip,done:true}:trip}
export function stats(trips,places){const done=trips.filter(t=>t.done&&t.visited.some(id=>t.stops.includes(id)&&places[id]));const visited=new Set(done.flatMap(t=>t.visited.filter(id=>t.stops.includes(id)&&places[id])));return {count:done.length,visited,districts:new Set([...visited].map(id=>places[id].district))}}
