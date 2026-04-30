import UserManagement from '../../components/users/UserManagement';

const Customers = () => {
  return (
    <UserManagement
      title="Customers"
      description="Staff can add, edit, and remove customer accounts only."
      roles={['customer']}
    />
  );
};

export default Customers;