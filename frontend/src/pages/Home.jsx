import Layout from "../components/Layout";
import DashboardCard from "../components/DashboardCard";

const Home = () => {
  return (
    <Layout>
      <div>

        <h2 className="text-3xl font-bold text-gray-700 mb-8">
          Dashboard
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

          <DashboardCard
            title="Total Complaints"
            value="120"
          />

          <DashboardCard
            title="Pending"
            value="40"
          />

          <DashboardCard
            title="Resolved"
            value="70"
          />

          <DashboardCard
            title="Rejected"
            value="10"
          />

        </div>

      </div>
    </Layout>
  );
};

export default Home;