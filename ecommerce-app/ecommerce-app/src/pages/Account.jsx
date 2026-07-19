import { withAuth } from "../hocs/withAuth";
import { useAuth } from "../hooks/useAuth";
import { Toggle } from "../components/Toggle";

const sections = [
  { title: "My Profile", body: "Manage your name, email, and password." },
  { title: "My Orders", body: "Track, return, or cancel an order." },
  { title: "My Reviews", body: "See the reviews you've left on products you've bought." },
];

function Account() {
  const { user, logOut } = useAuth();

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
      <h1 className="text-xl font-semibold mb-1">Manage My Account</h1>
      <p className="text-muted text-sm mb-8">{user?.email}</p>

      <div className="space-y-3">
        {sections.map((section) => (
          // Same shared Toggle component that powers the wishlist heart,
          // here driving each section's expanded/collapsed state.
          <Toggle
            key={section.title}
            render={(open, toggle) => (
              <div className="border border-black/10 rounded-md">
                <button
                  onClick={toggle}
                  aria-expanded={open}
                  className="w-full flex items-center justify-between px-4 py-3 text-sm font-medium"
                >
                  {section.title}
                  <span>{open ? "\u2212" : "+"}</span>
                </button>
                {open && <p className="px-4 pb-4 text-sm text-muted">{section.body}</p>}
              </div>
            )}
          />
        ))}
      </div>

      <button onClick={logOut} className="mt-8 text-sm text-brand underline">
        Log out
      </button>
    </div>
  );
}

export default withAuth(Account);
