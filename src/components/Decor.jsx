/* Decorative Post-its */
export default function Decor() {
  return (
    <div className="decor" aria-hidden="true">
      <div className="sheet s1">
        <b>Shopping list</b>
        <span>☐ ripe tomatoes</span>
        <span>☐ fresh basil</span>
        <span>☐ ricotta</span>
        <span>☐ lemons &amp; thyme</span>
        <span>☐ olive oil</span>
      </div>
      <div className="sheet s2">
        <b>New ideas</b>
        <span>★ veggie fritters</span>
        <span>★ pumpkin gnocchi</span>
        <span>★ lentil soup</span>
        <span>★ stuffed peppers</span>
        <span>★ mushroom pie</span>
      </div>
      <div className="note yellow edge-b">Add more basil!</div>
      <div className="note pink edge-l">Grandma says: always salt the water</div>
      <div className="note green edge-t">Sunday lunch for 8 ♥</div>
      <div className="card"><i className="tape" /><b>Tip:</b> toast your spices in a dry pan first</div>
    </div>
  );
}
