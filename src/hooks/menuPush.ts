import router from "@/router";
import { MenuList, footerItem } from "@/types/menu";

export default (item: MenuList | footerItem) => {
  if (item.link) {
    const a = document.createElement("a");
    a.style.display = "none";
    a.href = item.link;
    a.target = "_blank";
    a.click();
  } else if (item.name) {
    router.push({ name: item.name });
  }
};
