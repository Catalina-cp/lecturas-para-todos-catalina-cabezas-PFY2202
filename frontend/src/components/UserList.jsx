import UserCard from './UserCard';

export default function UserList({ users }) {
  if (users.length === 0) {
    return <p className="py-8 text-center text-stone-500">No se encontraron usuarios.</p>;
  }

  return (
    <ul className="grid gap-4 md:grid-cols-2">
      {users.map((user) => (
        <li key={user.id}>
          <UserCard user={user} />
        </li>
      ))}
    </ul>
  );
}
