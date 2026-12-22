import { useLoaderData } from "react-router";
import { login } from "../../shopify.server";
import { loginErrorMessage } from "./error.server";

export const loader = async ({ request }) => {
  const errors = loginErrorMessage(await login(request));

  return { errors };
};

export const action = async ({ request }) => {
  const errors = loginErrorMessage(await login(request));

  return {
    errors,
  };
};

export default function Auth() {
  const { errors } = useLoaderData();

  return (
    <main>
      <h1>Log in</h1>
      <p>Install or open this app from Shopify Admin to continue.</p>
      {errors.shop && <p role="alert">{errors.shop}</p>}
    </main>
  );
}
