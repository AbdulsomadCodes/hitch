import { router, type Href } from "expo-router";

// Goes back if there's a previous screen, otherwise opens the fallback route.
export function goBack(fallback: Href = "/dashboard") {
  if (router.canGoBack()) {
    router.back();
  } else {
    router.replace(fallback);
  }
}