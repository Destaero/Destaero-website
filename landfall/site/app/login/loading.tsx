/* FIX1: client-side visits to Sign in hold the card's place, so the footer never jumps up for a moment */
export default function Loading() {
  return (
    <div className="l-container fx-load -auth" role="status" aria-live="polite">
      <p className="sr-only">Loading sign in</p>
      <div className="fx-load__auth" aria-hidden="true">
        <span className="a-skel fx-load__h" />
        <span className="a-skel fx-load__line" />
        <span className="a-skel fx-load__field" />
        <span className="a-skel fx-load__field" />
        <span className="a-skel fx-load__field" />
      </div>
    </div>
  );
}
