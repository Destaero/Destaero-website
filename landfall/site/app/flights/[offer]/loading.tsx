/* FIX1: the fare and travelers steps load from the supplier (2 to 5 s). This skeleton shows at once, so
   "View fares" and "Continue" answer straight away and browser Back never waits on the pending page. */
export default function Loading() {
  return (
    <div className="l-container fx-load" role="status" aria-live="polite">
      <p className="sr-only">Loading your fares</p>
      <p className="fx-load__msg t-small t-muted" aria-hidden="true">Checking this flight with the airline</p>
      <div className="fx-load__grid" aria-hidden="true">
        <div className="fx-load__main">
          <span className="a-skel fx-load__h" />
          <span className="a-skel fx-load__line" />
          <span className="a-skel fx-load__card" />
          <span className="a-skel fx-load__card" />
        </div>
        <span className="a-skel fx-load__side" />
      </div>
    </div>
  );
}
