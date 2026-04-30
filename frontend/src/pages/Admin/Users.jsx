import UserManagement from '../../components/users/UserManagement';

const Users = () => {
  return (
    <UserManagement
      title="Users"
      description="Admin can create, edit, and remove both staff and customer accounts."
      roles={['customer', 'staff']}
    />
  );
};

export default Users;