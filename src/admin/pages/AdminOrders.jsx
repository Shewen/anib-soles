import { useEffect, useState } from "react";
import {
  FiSearch,
  FiEye,
  FiX,
  FiPackage,
  FiPhone,
  FiMail,
  FiMapPin,
} from "react-icons/fi";
import { supabase } from "../../services/supabase";

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);

  const fetchOrders = async () => {
    setLoading(true);

    const { data, error } = await supabase
      .from("Orders")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Orders error:", error);
      setOrders([]);
    } else {
      setOrders(data || []);
    }

    setLoading(false);
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const updateStatus = async (orderId, newStatus) => {
    setUpdating(true);

    const { error } = await supabase
      .from("Orders")
      .update({
        status: newStatus,
      })
      .eq("id", orderId);

    if (error) {
      console.error("Update order error:", error);
      alert(error.message);
      setUpdating(false);
      return;
    }

    setOrders((currentOrders) =>
      currentOrders.map((order) =>
        order.id === orderId
          ? { ...order, status: newStatus }
          : order
      )
    );

    if (selectedOrder?.id === orderId) {
      setSelectedOrder({
        ...selectedOrder,
        status: newStatus,
      });
    }

    setUpdating(false);
  };

  const filteredOrders = orders.filter((order) => {
    const searchTerm = search.toLowerCase();

    return (
      order.customer_name?.toLowerCase().includes(searchTerm) ||
      order.customer_email?.toLowerCase().includes(searchTerm) ||
      order.customer_phone?.toLowerCase().includes(searchTerm) ||
      String(order.id).toLowerCase().includes(searchTerm)
    );
  });

  const getStatusStyle = (status) => {
    switch (status?.toLowerCase()) {
      case "pending":
        return "bg-yellow-100 text-yellow-700";

      case "processing":
        return "bg-blue-100 text-blue-700";

      case "shipped":
        return "bg-purple-100 text-purple-700";

      case "delivered":
        return "bg-green-100 text-green-700";

      case "cancelled":
        return "bg-red-100 text-red-700";

      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  const formatDate = (date) => {
    if (!date) return "N/A";

    return new Date(date).toLocaleDateString("en-NG", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <p className="text-gray-500">
          Loading orders...
        </p>
      </div>
    );
  }

  return (
    <div className="relative">

      {/* Header */}

      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5 mb-8">

        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Orders
          </h1>

          <p className="text-gray-500 mt-2">
            Manage customer orders and update their status.
          </p>
        </div>

        <div className="bg-white px-5 py-3 rounded-xl border border-gray-100 shadow-sm">
          <span className="text-gray-500 text-sm">
            Total Orders
          </span>

          <p className="text-xl font-bold">
            {orders.length}
          </p>
        </div>

      </div>

      {/* Search */}

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 mb-6">

        <div className="relative">

          <FiSearch
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            size={20}
          />

          <input
            type="text"
            placeholder="Search by customer, email, phone or order ID..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full border border-gray-200 rounded-xl pl-12 pr-4 py-3 outline-none focus:border-[#D2B48C]"
          />

        </div>

      </div>

      {/* Orders */}

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">

        {filteredOrders.length === 0 ? (
          <div className="p-10 text-center">

            <FiPackage
              size={40}
              className="mx-auto text-gray-300"
            />

            <p className="text-gray-500 mt-4">
              {search
                ? "No orders match your search."
                : "No orders yet."}
            </p>

          </div>
        ) : (

          <div className="overflow-x-auto">

            <table className="w-full">

              <thead className="bg-gray-50 border-b">

                <tr>

                  <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">
                    Customer
                  </th>

                  <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">
                    Date
                  </th>

                  <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">
                    Total
                  </th>

                  <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">
                    Status
                  </th>

                  <th className="text-right px-6 py-4 text-sm font-semibold text-gray-600">
                    Action
                  </th>

                </tr>

              </thead>

              <tbody className="divide-y">

                {filteredOrders.map((order) => (

                  <tr
                    key={order.id}
                    className="hover:bg-gray-50 transition"
                  >

                    <td className="px-6 py-5">

                      <p className="font-semibold text-gray-900">
                        {order.customer_name}
                      </p>

                      <p className="text-sm text-gray-500">
                        {order.customer_phone}
                      </p>

                    </td>

                    <td className="px-6 py-5 text-sm text-gray-600">
                      {formatDate(order.created_at)}
                    </td>

                    <td className="px-6 py-5 font-semibold">
                      ₦{Number(
                        order.total_amount || 0
                      ).toLocaleString()}
                    </td>

                    <td className="px-6 py-5">

                      <span
                        className={`inline-flex px-3 py-1 rounded-full text-xs font-semibold capitalize ${getStatusStyle(
                          order.status
                        )}`}
                      >
                        {order.status || "Pending"}
                      </span>

                    </td>

                    <td className="px-6 py-5 text-right">

                      <button
                        onClick={() =>
                          setSelectedOrder(order)
                        }
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-gray-900 text-white text-sm hover:bg-[#D2B48C] hover:text-gray-900 transition"
                      >
                        <FiEye />
                        View
                      </button>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        )}

      </div>

      {/* Order Details Modal */}

      {selectedOrder && (

        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center px-4">

          <div className="bg-white w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl shadow-2xl">

            {/* Modal Header */}

            <div className="flex items-center justify-between p-6 border-b">

              <div>

                <p className="text-sm text-gray-500">
                  Order
                </p>
            <h2 className="text-2xl font-bold">
                {selectedOrder.order_number || `#${selectedOrder.id}`}
            </h2>

              </div>

              <button
                onClick={() => setSelectedOrder(null)}
                className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200"
              >
                <FiX />
              </button>

            </div>

            {/* Customer */}

            <div className="p-6">

              <h3 className="font-bold text-lg mb-4">
                Customer Information
              </h3>

              <div className="space-y-4">

                <div className="flex gap-3">
                  <FiPackage className="mt-1 text-gray-400" />

                  <div>
                    <p className="text-sm text-gray-500">
                      Name
                    </p>

                    <p className="font-medium">
                      {selectedOrder.customer_name}
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <FiMail className="mt-1 text-gray-400" />

                  <div>
                    <p className="text-sm text-gray-500">
                      Email
                    </p>

                    <p className="font-medium">
                      {selectedOrder.customer_email}
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <FiPhone className="mt-1 text-gray-400" />

                  <div>
                    <p className="text-sm text-gray-500">
                      Phone
                    </p>

                    <p className="font-medium">
                      {selectedOrder.customer_phone}
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <FiMapPin className="mt-1 text-gray-400" />

                  <div>
                    <p className="text-sm text-gray-500">
                      Delivery Address
                    </p>

                    <p className="font-medium">
                      {selectedOrder.delivery_address}
                    </p>
                  </div>
                </div>

              </div>

              {/* Status */}

              <div className="border-t mt-8 pt-6">

                <h3 className="font-bold text-lg mb-4">
                  Order Status
                </h3>

                <select
                  value={selectedOrder.status || "Pending"}
                  disabled={updating}
                  onChange={(e) =>
                    updateStatus(
                      selectedOrder.id,
                      e.target.value
                    )
                  }
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-[#D2B48C]"
                >

                  <option value="Pending">
                    Pending
                  </option>

                  <option value="Processing">
                    Processing
                  </option>

                  <option value="Shipped">
                    Shipped
                  </option>

                  <option value="Delivered">
                    Delivered
                  </option>

                  <option value="Cancelled">
                    Cancelled
                  </option>

                </select>

              </div>


<div className="border-t mt-8 pt-6">

  <h3 className="font-bold text-lg mb-4">
    Payment Status
  </h3>

  <select
    value={selectedOrder.payment_status || "Pending"}
    disabled={updating}
    onChange={async (e) => {
      const newStatus = e.target.value;

      setUpdating(true);

      const { error } = await supabase
        .from("Orders")
        .update({
          payment_status: newStatus,
        })
        .eq("id", selectedOrder.id);

      if (error) {
        console.error("Payment status update error:", error);
        alert(error.message);
        setUpdating(false);
        return;
      }

      setOrders((currentOrders) =>
        currentOrders.map((order) =>
          order.id === selectedOrder.id
            ? {
                ...order,
                payment_status: newStatus,
              }
            : order
        )
      );

      setSelectedOrder({
        ...selectedOrder,
        payment_status: newStatus,
      });

      setUpdating(false);
    }}
    className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-[#D2B48C]"
  >
    <option value="Pending">
      Pending
    </option>

    <option value="Paid">
      Paid
    </option>

    <option value="Failed">
      Failed
    </option>
  </select>

</div>

              {/* Total */}

              <div className="border-t mt-8 pt-6">

                <div className="flex justify-between text-xl font-bold">

                  <span>
                    Total
                  </span>

                  <span>
                    ₦{Number(
                      selectedOrder.total_amount || 0
                    ).toLocaleString()}
                  </span>

                </div>

              </div>

              {/* Items */}

              <div className="border-t mt-8 pt-6">

                <h3 className="font-bold text-lg mb-4">
                  Order Items
                </h3>

                {Array.isArray(selectedOrder.item) ? (

                  <div className="space-y-3">

                    {selectedOrder.item.map((item, index) => (

                      <div
                        key={index}
                        className="flex justify-between bg-gray-50 rounded-xl p-4"
                      >

                        <div>

                          <p className="font-medium">
                            {item.name}
                          </p>

                          <p className="text-sm text-gray-500">
                            Quantity: {item.quantity}
                          </p>

                        </div>

                        <p className="font-semibold">
                          ₦{Number(
                            item.price || 0
                          ).toLocaleString()}
                        </p>

                      </div>

                    ))}

                  </div>

                ) : (

                  <p className="text-gray-500">
                    Order item information unavailable.
                  </p>

                )}

              </div>

            </div>

          </div>

        </div>

      )}

    </div>
  );
}