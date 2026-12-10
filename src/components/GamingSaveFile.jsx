import "./GamingSaveFile.css";

// Replace these two values when you choose a game.
const saveFile = {
  title: "The Witcher 3",
  note: '"If you\'re to be hanged, ask for water. Anything can happen before they fetch it."',
};

export default function GamingSaveFile() {
  return (
    <section className="gaming-save" aria-labelledby="gaming-save-title">
      <header className="gaming-save__header">Save File</header>

      <div className="gaming-save__body">
        <div className="gaming-save__slot">
          <span className="gaming-save__crystal" aria-hidden="true" />

          <div className="gaming-save__slot-info">
            <p className="gaming-save__slot-label">Slot 01</p>
            <h2 id="gaming-save-title" className="gaming-save__title">
              {saveFile.title}
            </h2>
          </div>
        </div>

        <div className="gaming-save__note">
          <h3 className="gaming-save__note-label">Notes from play</h3>
          <p className="gaming-save__note-text">{saveFile.note}</p>
        </div>
      </div>
    </section>
  );
}
