import { Button } from "antd"
import Link from "next/link"

function page() {
    return (
        <div>
            Ceritanya keluar dari aplikasi

            <Link href="/">
                <Button type="primary">
                    Balik lagi
                </Button>
            </Link>
        </div>
    )
}

export default page
