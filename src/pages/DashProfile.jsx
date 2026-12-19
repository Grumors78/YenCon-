import { useOutletContext } from "react-router-dom";
import ShopForm from "../components/ShopForm.jsx";
import { useAuth } from "../context/AuthContext.jsx";

export default function DashProfile() {
  const { shop, reload } = useOutletContext();
  const { setShopLogo } = useAuth();
  return (
    <>
      <h1>Shop settings</h1>
      <ShopForm
        shop={shop}
        showVerification
        submitLabel="Save changes"
        onSaved={async (_res, logoUrl) => {
          await reload();
          setShopLogo(logoUrl); // keeps the profile picture in the header up to date
        }}
      />
    </>
  );
}
