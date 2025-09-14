import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import AccommodationList from './components/Accommodations/AccommodationList';
import AccommodationForm from './components/Accommodations/AccommodationForm';
import ActivityForm from "./components/Activities/ActivityForm";
import ActivityList from "./components/Activities/ActivityList";
import AttractionList from "./components/Attractions/AttractionList";
import AttractionForm from "./components/Attractions/AttractionForm";
import Navbar from "./components/NavBar/NavBar";
import DestinationForm from "./components/Destinations/DestinationForm";
import DestinationList from "./components/Destinations/DestinationList";
import MealForm from "./components/Meals/MealForm";
import MealList from "./components/Meals/MealList";
import TransportForm from "./components/Transports/TransportForm";
import TransportList from "./components/Transports/TransportList";
import TravelPackageForm from "./components/TravelPackages/TravelPackageForm";
import TravelPackageList from "./components/TravelPackages/TravelPackageList";
import TravelPackageDetails from "./components/TravelPackages/TravelPackageDetails";
import Login from "./components/Auth/Login";
import Logout from "./components/Auth/Logout";
import Register from "./components/Auth/Registration";
import BookingList from "./components/Booking/BookingList";
import MyItineraries from "./components/Booking/MyItineraries";
import ItineraryDetails from "./components/Booking/ItineraryDetails";

function App() {
  return (
      <Router>

          <Navbar />
        <Routes>
          <Route path="/accommodations" element={<AccommodationList />} />
          <Route path="/accommodations/new" element={<AccommodationForm />} />
          <Route path="/accommodations/edit/:id" element={<AccommodationForm />} />
            <Route path="/activities" element={<ActivityList />} />
            <Route path="/activities/add" element={<ActivityForm />} />
            <Route path="/activities/edit/:id" element={<ActivityForm />} />
            <Route path="/attractions" element={<AttractionList />} />
            <Route path="/attractions/add" element={<AttractionForm />} />
            <Route path="/attractions/edit/:id" element={<AttractionForm />} />
            <Route path="/destinations" element={<DestinationList />} />
            <Route path="/destinations/new" element={<DestinationForm />} />
            <Route path="/destinations/edit/:id" element={<DestinationForm />} />
            <Route path="/meals" element={<MealList />} />
            <Route path="/meals/new" element={<MealForm />} />
            <Route path="/meals/edit/:id" element={<MealForm />} />
            <Route path="/transports" element={<TransportList />} />
            <Route path="/transports/new" element={<TransportForm />} />
            <Route path="/transports/edit/:id" element={<TransportForm />} />
          <Route path="/travel-packages" element={<TravelPackageList />} />
          <Route path="/travel-packages/new" element={<TravelPackageForm />} />
          <Route path="/travel-packages/edit/:id" element={<TravelPackageForm />} />
          <Route path="/travel-packages/:id" element={<TravelPackageDetails />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/logout" element={<Logout />} />
          <Route path="/my-bookings" element={<BookingList />} />
          <Route path="/my-itineraries" element={<MyItineraries />} />
          <Route path="/itinerary/:id" element={<ItineraryDetails />} />
        </Routes>
      </Router>
  );
}

export default App;

