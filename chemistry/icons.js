const shapes={
 atom:'<circle cx="32" cy="32" r="29" fill="#fff4ac"/><g fill="none" stroke-width="2.9" stroke="#225378"><ellipse cx="32" cy="32" rx="25" ry="10"/><ellipse cx="32" cy="32" rx="25" ry="10" transform="rotate(60 32 32)"/><ellipse cx="32" cy="32" rx="25" ry="10" transform="rotate(-60 32 32)"/></g><circle cx="32" cy="32" r="7" fill="#fa7957" stroke-width="2"/><circle cx="45" cy="13" r="5" fill="#46dfd5" stroke-width="2"/>',
 star:'<path fill="#ffca27" stroke="#a35b18" stroke-width="3" d="M32 4 41 21 60 24 46 38 49 57 32 48 15 57 18 38 4 24 23 21Z"/><path fill="#fff796" stroke="none" d="M32 10 32 33 11 26 26 24Z"/>',
 compass:'<circle cx="32" cy="32" r="29" fill="#ffbc28"/><circle cx="32" cy="32" r="22" fill="#defaff"/><path d="M31 8v6m0 36v6M8 32h6m36 0h6"/><path d="M50 12 39 39 25 25Z" fill="#ff5a37"/><path d="M14 52 39 39 25 25Z" fill="white"/><circle cx="32" cy="32" r="4" fill="#ffcc4b"/>',
 book:'<path d="M3 14Q18 9 32 17Q46 9 61 14V54Q46 51 32 58Q18 51 3 54Z" fill="#28b6d4"/><path d="M7 8Q21 5 32 13Q43 5 57 8V47Q43 45 32 52Q21 45 7 47Z" fill="#fff8d7"/><path d="M32 13V51M13 20l12 3m-12 6 12 3m12-10 13-3m-13 12 13-3" stroke="#97572b"/><path d="M42 9v31l5-5 5 3V8Z" fill="#f26445" stroke-width="2"/>',
 chest:'<path d="M6 29V20Q6 9 17 9H47Q58 9 58 20V29" fill="#c76234"/><path d="M6 27H58V54H6Z" fill="#e67a37"/><path d="M12 11V54H20V9ZM44 9V54H52V11Z" fill="#ffcf48"/><path d="M4 26H60V34H4ZM7 49H57V56H7Z" fill="#ffcf48"/><rect x="24" y="25" width="16" height="17" rx="4" fill="#ffe16c"/><path d="M32 32v4"/>',
 game:'<path d="M18 16H46Q54 16 57 29L61 47Q62 58 52 55L41 44H23L12 55Q2 58 3 47L7 29Q10 16 18 16Z" fill="#7fdbe8"/><path d="M13 30h13M19.5 23v14" stroke-width="5"/><circle cx="40" cy="34" r="4" fill="#ffbe2a"/><circle cx="48" cy="26" r="4" fill="#f86a48"/><path d="M27 16V9H38"/>',
 teacher:'<path d="M9 30V8H57V47H37M36 32 48 21M17 55v-6M6 55v-9q0-7 7-7h13l10-10"/><circle cx="20" cy="26" r="7"/>',
 sound:'<path d="M6 24H17L33 10V54L17 40H6ZM42 23q9 9 0 18M50 13q18 19 0 38"/>',
 mute:'<path d="M6 24H17L33 10V54L17 40H6ZM43 23l15 18m0-18L43 41"/>',
 full:'<path d="M8 24V8H24M40 8H56V24M56 40V56H40M24 56H8V40"/>',
 back:'<path d="M27 12 7 32 27 52M8 32H56"/>',
 next:'<path d="M37 12 57 32 37 52M56 32H8"/>',
 close:'<path d="M13 13 51 51M51 13 13 51"/>',
 play:'<path d="M16 9 54 32 16 55Z" fill="currentColor"/>',
 check:'<path d="M8 32 24 48 56 15"/>',
 refresh:'<path d="M13 19a23 23 0 1 1 -3 22M11 6v17h17"/>',
 bulb:'<path d="M25 46q0-6-7-13a19 19 0 1 1 28 0q-7 7-7 13ZM26 55H38M32 45V28"/>',
 flag:'<path d="M12 57V7q10-6 21 0t21 0v28q-10 6-21 0t-21 0" fill="#ff7852"/>'
}
function ic(name,n=24){
 const pic=['atom','compass','star','game','book','chest','flag'].includes(name)
 return `<svg aria-hidden="true" width="${n}" height="${n}" viewBox="0 0 64 64" fill="none" stroke="${pic?'#173853':'currentColor'}" stroke-width="${pic?3.5:5}" stroke-linecap="round" stroke-linejoin="round">${shapes[name]}</svg>`
}
