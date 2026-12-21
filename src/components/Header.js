import { signOut } from 'firebase/auth';
import { auth } from '../utils/firebase';
import { useNavigate } from 'react-router';
import { useSelector } from 'react-redux';

const Header = () => {
  const navigate = useNavigate();
  const user = useSelector((store) => store.user);
  const handleSignOut = () => {
    signOut(auth)
      .then(() => {
        navigate('/');
        // Sign-out successful.
      })
      .catch((error) => {
        // An error happened.
      });
  };
  return (
    <div className="absolute w-screen px-8 py-2 bg-gradient-to-b from-black z-10 flex items-center justify-between">
      <img
        className="w-44"
        src="https://occ.a.nflxso.net/dnmt/api/v6/iL4oJVDYZ8KLSrJ6eG2OwtghbfQ/AAAAAS6l27Vlg_wxQ-yA9fRU5ACyEbvDusVWAvGSsm1FIsZ-I7pe9LWOTyLiZsiZnErgGXdsu47uK6pD6hEUP-KSSnGkP3XCE3mwQ21wKhpQXOyTYkX44jQUUpRDmdM8GLl8KfffPfJUTXk.svg"
        alt="my-ott-logo"
      />

      {user && (
        <div>
          <button
            onClick={handleSignOut}
            className=" font-bold bg-red-600 text-white px-4 py-2 rounded"
          >
            Sign Out
          </button>
        </div>
      )}
    </div>
  );
};

export default Header;
