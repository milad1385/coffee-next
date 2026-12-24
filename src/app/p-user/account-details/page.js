import Layout from "@/components/layouts/UserPanelLayout";
import AccountDetails from "@/components/templates/p-user/details/AccountDetails";

export const metadata = {
  title: "اطلاعات کاربری",
};
const page = () => {
  return (
    <Layout>
      <AccountDetails />
    </Layout>
  );
};

export default page;
