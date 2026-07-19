import facebookIcon from "../assets/icons/facebook.svg";
import twitterIcon from "../assets/icons/twitter.svg";
import instagramIcon from "../assets/icons/instagram.svg";
import linkedinIcon from "../assets/icons/linkedin.svg";
import qrCode from "../assets/images/qr-code.png";
import googlePlayBadge from "../assets/images/google-play-badge.png";
import appStoreBadge from "../assets/images/app-store-badge.png";

const Send = (props) => (
  <svg viewBox="0 0 24 24" width={16} height={16} fill="none" stroke="currentColor" strokeWidth={2} {...props}>
    <path d="m22 2-7 20-4-9-9-4Z" />
    <path d="M22 2 11 13" />
  </svg>
);

export default function Footer() {
  return (
    <footer className="bg-ink text-white mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-2 md:grid-cols-5 gap-8 text-sm">
        {/* Exclusive / Subscribe */}
        <div>
          <h3 className="font-semibold text-base mb-4">Exclusive</h3>
          <p className="mb-2">Subscribe</p>
          <p className="text-white/60 mb-3">Get 10% off your first order</p>
          <form className="flex items-center border border-white/60 rounded px-3 py-2 w-full max-w-[200px]">
            <input
              type="email"
              placeholder="Enter your email"
              className="bg-transparent text-white placeholder-white/60 text-xs outline-none w-full"
            />
            <button type="submit" aria-label="Subscribe">
              <Send size={16} className="ml-2 shrink-0" />
            </button>
          </form>
        </div>

        {/* Support */}
        <div>
          <h3 className="font-semibold text-base mb-4">Support</h3>
          <ul className="space-y-2 text-white/60">
            <li>111 Bijoy sarani, Dhaka,<br />DH 1515, Bangladesh.</li>
            <li>exclusive@gmail.com</li>
            <li>+88015-88888-9999</li>
          </ul>
        </div>

        {/* Account */}
        <div>
          <h3 className="font-semibold text-base mb-4">Account</h3>
          <ul className="space-y-2 text-white/60">
            <li><a href="/account">My Account</a></li>
            <li><a href="/login">Login / Register</a></li>
            <li><a href="/cart">Cart</a></li>
            <li><a href="/wishlist">Wishlist</a></li>
            <li><a href="/shop">Shop</a></li>
          </ul>
        </div>

        {/* Quick Link */}
        <div>
          <h3 className="font-semibold text-base mb-4">Quick Link</h3>
          <ul className="space-y-2 text-white/60">
            <li><a href="/privacy-policy">Privacy Policy</a></li>
            <li><a href="/terms-of-use">Terms Of Use</a></li>
            <li><a href="/faq">FAQ</a></li>
            <li><a href="/contact">Contact</a></li>
          </ul>
        </div>

        {/* Download App */}
        <div>
          <h3 className="font-semibold text-base mb-4">Download App</h3>
          <p className="text-white/60 text-xs mb-2">Save $3 with App New User Only</p>
          <div className="flex gap-2 mb-3">
            <div className="w-16 h-16 bg-white shrink-0" aria-hidden="true">
              <img src={qrCode} alt="Download app QR code" className="w-full h-full object-contain" />
            </div>
            <div className="flex flex-col gap-1">
              <img src={googlePlayBadge} alt="Get it on Google Play" className="h-7 w-auto" />
              <img src={appStoreBadge} alt="Download on the App Store" className="h-7 w-auto" />
            </div>
          </div>
          <div className="flex gap-4">
            <a href="#" aria-label="Facebook"><img src={facebookIcon} alt="" className="w-[18px] h-[18px]" /></a>
            <a href="#" aria-label="Twitter"><img src={twitterIcon} alt="" className="w-[18px] h-[18px]" /></a>
            <a href="#" aria-label="Instagram"><img src={instagramIcon} alt="" className="w-[18px] h-[18px]" /></a>
            <a href="#" aria-label="LinkedIn"><img src={linkedinIcon} alt="" className="w-[18px] h-[18px]" /></a>
          </div>
        </div>
      </div>

      <div className="text-center text-white/40 text-xs py-4 border-t border-white/10">
        &copy; Copyright Rimel {new Date().getFullYear()}. All right reserved
      </div>
    </footer>
  );
}