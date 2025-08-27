import { formatNumber } from '../utils';

const Navbar = () => {
  const total = 25000;
  const token = false; // simula login

  return (
    <nav className="d-flex justify-content-between align-items-center p-3 bg-light shadow-sm">
      
      {/* Boton de Home */}
      <div className="d-flex gap-2">

        <button type="button" className="btn btn-outline-primary">🍕 Home</button>

        {/* Botones que dependen del token */}
        {token ? (
          <>
            <button type="button" className="btn btn-outline-primary">🔓 Profile</button>
            <button type="button" className="btn btn-outline-primary">🔒 Logout</button>
          </>
        ) : (
          <>
            <button type="button" className="btn btn-outline-primary">🔐 Login</button>
            <button type="button" className="btn btn-outline-primary">🔐 Register</button>
          </>
        )}
      </div>

      {/* Total siempre visible */}
      <button type="button" className="btn btn-success">
        🛒 Total: ${formatNumber(total)}
      </button>
    </nav>
  );
};

export default Navbar;
