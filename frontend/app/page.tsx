const recommendedAlbum = {
  title: "Heaven or Las Vegas",
  artist: "Cocteau Twins",
  cover: "cover-cocteau",
};

const profile = {
  name: "John Doe",
  username: "john.doe",
  initials: "JD",
  bio: "Junto discos para escuchar de noche.",
  className: "Entre Brumas",
  perk: {
    name: "Guitarras en capas",
    reason: "Por juntar Loveless y Dynamo en el mismo Top 4.",
  },
  albums: [
    recommendedAlbum,
    { title: "Dynamo", artist: "Soda Stereo", cover: "cover-dynamo" },
    { title: "Loveless", artist: "My Bloody Valentine", cover: "cover-loveless" },
    { title: "Bloom", artist: "Beach House", cover: "cover-bloom" },
  ],
  recommendation: {
    album: recommendedAlbum,
    note: "Si te gustan las guitarras de Dynamo, probá este disco.",
  },
};

export default function ProfilePage() {
  const { album, note } = profile.recommendation;

  return (
    <div className="site-frame mx-auto">
      <header className="masthead flex items-center gap-2">
        <span className="site-mark" aria-hidden="true">♪</span>
        <span>Tiny Music</span>
      </header>

      <main className="profile-layout grid gap-2">
        <section className="panel profile-panel min-w-0" aria-labelledby="profile-name">
          <h1 className="panel-bar" id="profile-name">{profile.name}</h1>
          <div className="profile-details">
            <span className="avatar" aria-hidden="true">{profile.initials}</span>
            <p className="handle">@{profile.username}</p>
            <p className="bio">{profile.bio}</p>
            <dl className="profile-traits">
              <div>
                <dt>Class</dt>
                <dd className="musical-class">{profile.className}</dd>
              </div>
              <div>
                <dt>Perk</dt>
                <dd>
                  <strong>{profile.perk.name}</strong>
                  <p>{profile.perk.reason}</p>
                </dd>
              </div>
            </dl>
          </div>
        </section>

        <nav className="panel profile-index" aria-labelledby="index-heading">
          <h2 className="panel-bar" id="index-heading">En esta ficha</h2>
          <ul>
            <li><a href="#top-4">Top 4</a></li>
            <li><a href="#empeza-por-aca">Empezá por acá</a></li>
          </ul>
        </nav>

        <div className="profile-content grid min-w-0 content-start gap-2">
          <section className="panel" aria-labelledby="top-4">
            <h2 id="top-4" className="panel-bar">Top 4 de {profile.name}</h2>
            <ol className="album-shelf grid grid-cols-2 sm:grid-cols-4">
              {profile.albums.map((entry) => (
                <li key={entry.title} className="min-w-0">
                  <span className={`album-cover ${entry.cover}`} aria-hidden="true" />
                  <strong>{entry.title}</strong>
                  <span className="album-artist">{entry.artist}</span>
                </li>
              ))}
            </ol>
          </section>

          <section className="panel recommendation-panel" aria-labelledby="empeza-por-aca">
            <h2 id="empeza-por-aca" className="panel-bar">Empezá por acá</h2>
            <div className="recommendation-body flex items-start gap-3">
              <span className={`album-cover ${album.cover}`} aria-hidden="true" />
              <div className="min-w-0">
                <h3>{album.title}</h3>
                <p className="album-artist">{album.artist}</p>
                <blockquote>«{note}»</blockquote>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
