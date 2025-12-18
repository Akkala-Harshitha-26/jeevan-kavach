import Link from "next/link"

const Footer = () => {
  return (
    <footer className="bg-gray-100 py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <h3 className="text-sm font-semibold text-gray-900 tracking-wider uppercase mb-4">About Us</h3>
            <p className="text-base text-gray-600">
              Your trusted partner in health management. We provide tools and resources to help you stay informed and in
              control of your health.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-900 tracking-wider uppercase mb-4">Emergency Features</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/qr-generator" className="text-base text-gray-600 hover:text-red-600 transition-colors">
                  Generate QR Code
                </Link>
              </li>
              <li>
                <Link href="/scanner" className="text-base text-gray-600 hover:text-red-600 transition-colors">
                  QR Scanner
                </Link>
              </li>
              <li>
                <Link href="/health-records" className="text-base text-gray-600 hover:text-red-600 transition-colors">
                  Health Records
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="text-base text-gray-600 hover:text-red-600 transition-colors">
                  Dashboard
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-900 tracking-wider uppercase mb-4">Contact Us</h3>
            <p className="text-base text-gray-600">Email: support@example.com</p>
            <p className="text-base text-gray-600">Phone: +1 (555) 123-4567</p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-900 tracking-wider uppercase mb-4">Follow Us</h3>
            <ul className="space-y-3">
              <li>
                <Link href="#" className="text-base text-gray-600 hover:text-red-600 transition-colors">
                  Facebook
                </Link>
              </li>
              <li>
                <Link href="#" className="text-base text-gray-600 hover:text-red-600 transition-colors">
                  Twitter
                </Link>
              </li>
              <li>
                <Link href="#" className="text-base text-gray-600 hover:text-red-600 transition-colors">
                  Instagram
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-12 border-t border-gray-200 pt-8">
          <p className="text-base text-gray-500 text-center">
            &copy; {new Date().getFullYear()} Health App. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
