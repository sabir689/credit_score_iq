import { createBrowserRouter } from "react-router";
import RootLayout from "../layouts/RootLayout";
import home from "../pages/Home/home";
import IdentityIQSignup from "../pages/trialform/IdentityIQSignup";

export const router = createBrowserRouter([
    {
        path: "/",
        Component: RootLayout,
        children: [{


            index: true,
            Component: home
        },
        {
            path: "signup",
            Component: IdentityIQSignup,
        },

        ]
    },
]);