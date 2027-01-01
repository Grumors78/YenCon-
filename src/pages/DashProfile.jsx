import { useOutletContext } from "react-router-dom";
import BackButton from "../components/BackButton.jsx";
import ShopForm from "../components/ShopForm.jsx";
import { ShareLinkBox } from "../components/ShareButton.jsx";
import { useAuth } from "../context/AuthContext.jsx";

export default function DashProfile() {
  const { shop, reload } = useOutletContext();
  const { setShopLogo } = useAuth();
  return (
    <>
      <div className="dash-head">
        <div className="inline-page-head">
          <BackButton />
          <h1>Shop settings</h1>
        </div>
        <p className="meta dash-sub">Keep your logo, WhatsApp contact, and shop bio up to date.</p>
      </div>
      <ShopForm
        shop={shop}
        showVerification
        splitDesktop
        submitLabel="Save changes"
        onSaved={async (_res, logoUrl) => {
          await reload();
          setShopLogo(logoUrl); // keeps the profile picture in the header up to date
        }}
      />
      {shop && (
        <ShareLinkBox
          type="shop"
          id={shop.id}
          title={shop.shop}
          description="Send this link to customers so they can browse all your products."
          previewTo={`/vendor/${shop.id}`}
        />
      )}
    </>
  );
}
