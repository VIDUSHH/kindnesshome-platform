import React from 'react';

const DonationHistory = ({ donations }) => {
  if (!donations || donations.length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-gray-500">No donations yet</p>
      </div>
    );
  }

  const totalDonated = donations.reduce((sum, donation) => sum + donation.amount, 0);

  return (
    <div className="bg-white shadow overflow-hidden sm:rounded-md">
      <div className="px-4 py-5 sm:px-6">
        <h3 className="text-lg leading-6 font-medium text-gray-900">
          Donation History
        </h3>
        <p className="mt-1 max-w-2xl text-sm text-gray-500">
          Total donated: ${totalDonated.toFixed(2)}
        </p>
      </div>
      <div className="border-t border-gray-200">
        <ul className="divide-y divide-gray-200">
          {donations.map((donation) => (
            <li key={donation.id} className="px-4 py-4 sm:px-6">
              <div className="flex items-center justify-between">
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">
                    {donation.organization_name}
                  </p>
                  <p className="text-sm text-gray-500">
                    {new Date(donation.created_at).toLocaleDateString()}
                  </p>
                </div>
                <div className="ml-4 flex-shrink-0">
                  <p className="text-sm font-medium text-green-600">
                    ${donation.amount.toFixed(2)}
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default DonationHistory;
