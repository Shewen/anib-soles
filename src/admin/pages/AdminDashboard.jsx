import { useEffect, useState } from "react";
import { Package, ShoppingBag, Users, DollarSign } from "lucide-react";
import { supabase } from "../../services/supabase";

function AdminDashboard() {
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      setLoading(true);

      const [
        { data: productsData, error: productsError },
        { data: ordersData, error: ordersError },
      ] = await Promise.all([
        supabase.from("Products").select("*"),
        supabase.from("Orders").select("*"),
      ]);

      if (productsError) {
        console.error("Products error:", productsError);
      }

      if (ordersError) {
        console.error("Orders error:", ordersError);
      }

      setProducts(productsData || []);
      setOrders(ordersData || []);

      setLoading(false);
    };

    fetchDashboardData();
  }, []);

  const totalSales = orders.reduce(
    (total, order) => total + Number(order.total_amount || 0),
    0
  );

  const lowStockProducts = products.filter(
    (product) => Number(product.stock) <= 5
  );

  const stats = [
    {
      title: "Total Sales",
      value: `₦${totalSales.toLocaleString()}`,
      icon: DollarSign,
    },
    {
      title: "Products",
      value: products.length,
      icon: Package,
    },
    {
      title: "Orders",
      value: orders.length,
      icon: ShoppingBag,
    },
    {
      title: "Customers",
      value: new Set(
        orders.map((order) => order.customer_phone)
      ).size,
      icon: Users,
    },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <p className="text-gray-500">
          Loading dashboard...
        </p>
      </div>
    );
  }

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">
          Dashboard
        </h1>

        <p className="text-gray-500 mt-2">
          Here's what's happening with your store.
        </p>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">
                    {stat.title}
                  </p>

                  <h2 className="text-2xl font-bold text-gray-900 mt-2">
                    {stat.value}
                  </h2>
                </div>

                <div className="p-3 rounded-xl bg-gray-100">
                  <Icon size={22} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Lower sections */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mt-8">

        {/* Recent Orders */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
          <div className="p-6 border-b">
            <h2 className="text-lg font-semibold">
              Recent Orders
            </h2>
          </div>

          {orders.length === 0 ? (
            <div className="p-6 text-gray-500">
              No orders yet.
            </div>
          ) : (
            <div className="divide-y">
              {orders.slice(0, 5).map((order) => (
                <div
                  key={order.id}
                  className="p-5 flex items-center justify-between"
                >
                  <div>
                    <p className="font-medium">
                      {order.customer_name}
                    </p>

                    <p className="text-sm text-gray-500">
                      {order.customer_phone}
                    </p>
                  </div>

                  <div className="text-right">
                    <p className="font-semibold">
                      ₦
                      {Number(
                        order.total_amount
                      ).toLocaleString()}
                    </p>

                    <span className="text-xs capitalize text-gray-500">
                      {order.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Low Stock */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
          <div className="p-6 border-b">
            <h2 className="text-lg font-semibold">
              Low Stock Products
            </h2>
          </div>

          {lowStockProducts.length === 0 ? (
            <div className="p-6 text-gray-500">
              All products have healthy stock levels.
            </div>
          ) : (
            <div className="divide-y">
              {lowStockProducts.slice(0, 5).map((product) => (
                <div
                  key={product.id}
                  className="p-5 flex items-center justify-between"
                >
                  <div>
                    <p className="font-medium">
                      {product.name}
                    </p>

                    <p className="text-sm text-gray-500">
                      {product.category}
                    </p>
                  </div>

                  <span className="text-sm font-semibold text-red-500">
                    {product.stock} left
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}

export default AdminDashboard;