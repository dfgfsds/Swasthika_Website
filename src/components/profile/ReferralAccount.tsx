import { useEffect, useState } from "react";
// import { updateUserAPi } from "@/api-endpoints/authendication";
import { InvalidateQueryFilters, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { useVendor } from "../../context/VendorContext";
import { toast } from "react-toastify";
import { baseUrl } from "../../api-endpoints/ApiUrls";
import { useUser } from "../../context/UserContext";


export default function ReferralAccount() {
    const { user }: any = useUser();

    const [referralCode, setReferralCode] = useState<string | null>(null);
    const [copySuccess, setCopySuccess] = useState(false);
    const queryClient = useQueryClient();
    const { vendorId } = useVendor();

    useEffect(() => {
        if (user) {

            setReferralCode(user?.data?.referral_code || null);
        }
    }, [user]);

    ;


    // ✅ Generate Referral Code
    const handleGenerateReferral = async () => {
        try {
            const payload = {
                user_id: user?.data?.id,
                vendor_id: vendorId,
                updated_by: "user"
            }
            const response = await axios.post(`${baseUrl}/generate-user-referral-code/`, payload);
            toast.success("Referral code generated successfully!");
            queryClient.invalidateQueries(["gerUserData"] as InvalidateQueryFilters);

        } catch (error) {
            console.error("Error generating referral code:", error);
            toast.error("Failed to generate referral code.");
        }
    };

    // ✅ Copy to Clipboard
    const handleCopy = async () => {
        if (referralCode) {
            await navigator.clipboard.writeText(referralCode);
            setCopySuccess(true);
            toast.success("Referral code copied!");
            setTimeout(() => setCopySuccess(false), 2000);
        }
    };

    return (
        <div className="space-y-8">
  <div className="border rounded-lg shadow-sm p-6 bg-white">
    {/* Title */}
    <h2 className="text-lg font-semibold text-gray-800 mb-4">
      Referral Information
    </h2>

    {/* Referral Code Section */}
    <div className="mt-8 space-y-3">
      {referralCode ? (
        <div className="flex items-center gap-3">
          <input
            type="text"
            value={referralCode}
            readOnly
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none bg-gray-50"
          />

          <button
            onClick={handleCopy}
            className="flex items-center gap-2 px-4 py-2 border rounded-md text-sm hover:bg-gray-100"
          >
            {/* icon optional */}
            {/* <Copy size={18} /> */}
            {copySuccess ? "Copied!" : "Copy"}
          </button>
        </div>
      ) : (
        <button
          onClick={handleGenerateReferral}
          className="px-5 py-2 rounded-md text-white bg-[#a8822d] hover:bg-[#7f5f20]"
        >
          Generate Referral Code
        </button>
      )}
    </div>
  </div>
</div>

    );
}
