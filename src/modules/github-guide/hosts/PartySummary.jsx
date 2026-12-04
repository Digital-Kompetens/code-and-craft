// =====================================================================
// The summary in the missions panel when every mission in a world is
// done: what the participant has done, counted from Git.
// =====================================================================

const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;

export default function PartySummary({ world, work, missionCount }) {
  const items = [
    plural(missionCount, 'uppdrag', 'uppdrag'),
    work && work.commits > 0 && plural(work.commits, 'commit', 'commits'),
    work && work.branches > 0 && plural(work.branches, 'branch', 'branches'),
    work && work.merges > 0 && plural(work.merges, 'merge', 'merges'),
    work && work.reverts > 0 && plural(work.reverts, 'revert', 'reverts'),
    work && work.solved > 0 && plural(work.solved, 'löst konflikt', 'lösta konflikter'),
  ].filter(Boolean);
  return (
    <section className="party-summary" aria-labelledby="party-summary-title">
      <h3 id="party-summary-title">Alla uppdrag i {world.label ?? world.name} är klara</h3>
      <p>Det här har du gjort:</p>
      <ul>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <p>Vill du öva mer kan du göra uppdragen i en annan värld, med en annan fil och andra branchnamn.</p>
    </section>
  );
}
