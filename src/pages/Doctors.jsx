import React from 'react';
import { Navigate } from 'react-router-dom';
import { useWebsite } from '../context/WebsiteContext';
import DoctorDetails from './DoctorDetails';

export default function Doctors() {
  const { publishedDoctors } = useWebsite();
  const leadSlug = publishedDoctors[0]?.slug || 'dr-ajay-rathod';

  if (leadSlug) {
    return <Navigate to={`/doctors/${leadSlug}`} replace />;
  }

  return <DoctorDetails />;
}
