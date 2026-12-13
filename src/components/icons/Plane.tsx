export function Flight({ drift }: { drift?: number }) {
  return (
    <div className="flight" aria-hidden="true" data-drift={drift}>
      <svg viewBox="0 0 540 125">
        <path d="M540 108C370 140 252 45 310 18S366 124 212 84Q125 62 12 20" />
      </svg>
      <Plane />
    </div>
  );
}

export default function Plane() {
  return (
    <svg className="glider" viewBox="0 0 80 42" aria-hidden="true">
      <path d="M2 3 76 14 54 23Z" fill="#fffdf0" />
      <path d="M2 3 54 23 48 38Z" fill="#aabac9" />
      <path d="M2 3 48 38 46 26Z" fill="#657c95" />
      <path d="M2 3 46 26 38 36Z" fill="#fff9e6" />
    </svg>
  );
}
