const pages = [
  { path: "/", label: "Lesson room" },
  { path: "/homework", label: "Homework" },
  { path: "/corrections", label: "Corrections" },
  { path: "/drills", label: "Drills" },
  { path: "/agenda", label: "Next lesson" },
];

function NavBar({ currentPath, onNavigate }) {
  return (
    <nav>
      {pages.map((page) => (
        <a
          href={page.path}
          onClick={(e) => {
            e.preventDefault();
            onNavigate(page.path);
          }}
          key={page.path}
          aria-current={page.path === currentPath ? "page" : undefined}
        >
          {page.label}
        </a>
      ))}
    </nav>
  );
}

export default NavBar;
