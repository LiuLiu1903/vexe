import { Routes, Route } from "react-router-dom";

import MasterLayout from "../layouts/MasterLayout";
import BookingLayout from "../layouts/BookingLayout";
import AdminLayout from "../layouts/AdminLayout";

import Trips from "../pages/Trips";
import Seats from "../pages/Seats";
import Checkout from "../pages/Checkout";
import MyTickets from "../pages/MyTickets";
import Login from "../pages/Login";
import Register from "../pages/Register";

import Dashboard from "../pages/admin/Dashboard";

import TripList from "../pages/admin/Trips/index";
import CreateTrip from "../pages/admin/Trips/create";
import EditTrip from "../pages/admin/Trips/edit";

import BusList from "../pages/admin/Buses/index";
import CreateBus from "../pages/admin/Buses/create";
import EditBus from "../pages/admin/Buses/edit";

import BusTypeList from "../pages/admin/BusTypes/index";
import CreateBusType from "../pages/admin/BusTypes/create";
import EditBusType from "../pages/admin/BusTypes/edit";

import RouteList from "../pages/admin/Routes/index";
import CreateRoute from "../pages/admin/Routes/create";
import EditRoute from "../pages/admin/Routes/edit";

import UserList from "../pages/admin/Users/index";

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<MasterLayout />}>
        <Route path="/" element={<Trips />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/my-tickets" element={<MyTickets />} />
      </Route>

      <Route element={<BookingLayout />}>
        <Route path="/seats/:id" element={<Seats />} />
        <Route path="/checkout" element={<Checkout />} />
      </Route>

      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<Dashboard />} />
        
        <Route path="trips" element={<TripList />} />
        <Route path="trips/create" element={<CreateTrip />} />
        <Route path="trips/edit/:id" element={<EditTrip />} />

        <Route path="buses" element={<BusList />} />
        <Route path="buses/create" element={<CreateBus />} />
        <Route path="buses/edit/:id" element={<EditBus />} />

        <Route path="bus-types" element={<BusTypeList />} />
        <Route path="bus-types/create" element={<CreateBusType />} />
        <Route path="bus-types/edit/:id" element={<EditBusType />} />

        <Route path="routes" element={<RouteList />} />
        <Route path="routes/create" element={<CreateRoute />} />
        <Route path="routes/edit/:id" element={<EditRoute />} />

        <Route path="users" element={<UserList />} />
      </Route>

      <Route path="*" element={<div className="text-center mt-5">404 - Không tìm thấy trang</div>} />
    </Routes>
  );
}