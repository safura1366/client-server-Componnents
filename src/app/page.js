import Image from "next/image";
import styles from "./page.module.css";
import ServerComponent from "./components/ServerComponent";
import ClientComponent from "./components/ClientComponent";

export default function Home() {
  return (
 <>
   <h1>کلاینت کامپوننت ها و سرور کامپوننت ها</h1>
   <ServerComponent/>
   <ClientComponent/>
 </>
  );
}
