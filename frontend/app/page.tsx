import { ProfileMusic } from "./profile-music";
import { loadJohnDoesTopFour } from "./top-four";

export const dynamic = "force-dynamic";

const profile = {
  name: "John Doe",
  username: "john.doe",
  initials: "JD",
  bio: "Junto discos para escuchar de noche.",
  className: "Entre Brumas",
  perk: {
    name: "Guitarras en capas",
    reason: "Me gustan las guitarras que se mezclan hasta sonar como una sola textura.",
  },
};

export default async function ProfilePage() {
  const topFour = await loadJohnDoesTopFour();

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

        {topFour === null ? (
          <section className="panel profile-content" aria-labelledby="top-4">
            <h2 className="panel-bar" id="top-4">Top 4 de {profile.name}</h2>
            <p className="empty-selection">No pudimos cargar el Top 4. Recargá la página para volver a intentar.</p>
          </section>
        ) : (
          <ProfileMusic profileName={profile.name} initialTopFour={topFour} />
        )}
      </main>
    </div>
  );
}
