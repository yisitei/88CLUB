import { render, screen, waitForElementToBeRemoved, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import App from "../App";

const googleMapsUrl =
  "https://www.google.com/maps?q=JM67%2BHJM,+Bangsri,+Kec.+Sukodono,+Kabupaten+Sidoarjo,+Jawa+Timur,+Indonesia&ftid=0x2dd7e2fdc9745aa3:0x408c50358bf0d761&g_mp=CiVnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLkdldFBsYWNlEAMYASAF&hl=en-US&source=embed";

const renderRoute = (route = "/") =>
  render(
    <MemoryRouter initialEntries={[route]}>
      <App />
    </MemoryRouter>
  );

const enterSite = async () => {
  const user = userEvent.setup();
  await waitForElementToBeRemoved(
    () => screen.queryByRole("status", { name: /88club loading/i }),
    { timeout: 2500 }
  );
  return user;
};

describe("88club app", () => {
  it("shows a logo-only smooth loading screen before entering", () => {
    renderRoute("/");

    expect(screen.getByRole("status", { name: /88club loading/i })).toBeInTheDocument();
    expect(screen.getByRole("img", { name: /88club logo/i })).toBeInTheDocument();
    expect(screen.queryByText("88clubcoffee")).not.toBeInTheDocument();
    expect(screen.queryByText(/04 pm - 01 am/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Thursday : OFF/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/@kedaisrirejeki888/i)).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /continue to 88club/i })).not.toBeInTheDocument();
    expect(
      screen.queryByRole("heading", { name: /clear vision of coffee/i })
    ).not.toBeInTheDocument();
  });

  it("renders the home route with local copy and action CTAs", () => {
    renderRoute("/");
    return enterSite().then(() => {
      expect(screen.getByRole("link", { name: /skip to content/i })).toHaveAttribute(
        "href",
        "#main-content"
      );
      expect(screen.getByRole("link", { name: "88club" })).toBeInTheDocument();
      expect(screen.getByRole("img", { name: /88club logo/i })).toBeInTheDocument();
      expect(screen.getAllByRole("link", { name: /buka maps/i })[0]).toHaveAttribute(
        "href",
        googleMapsUrl
      );
      expect(screen.getAllByRole("link", { name: /lihat instagram/i })[0]).toHaveAttribute(
        "href",
        "https://www.instagram.com/88clubcoffee/"
      );
      expect(screen.getByRole("heading", { name: /ngopi malam di sidoarjo/i })).toBeInTheDocument();
      expect(screen.getAllByText(/buka 04 pm - 01 am/i).length).toBeGreaterThan(0);
      expect(
        screen.queryByRole("heading", { name: /clear vision of coffee/i })
      ).not.toBeInTheDocument();
    });
  });

  it("keeps high-intent quick actions available across pages", async () => {
    renderRoute("/gallery");
    await enterSite();

    const quickActions = screen.getByRole("navigation", { name: /quick actions/i });

    expect(within(quickActions).getByRole("link", { name: /maps/i })).toHaveAttribute(
      "href",
      googleMapsUrl
    );
    expect(within(quickActions).getByRole("link", { name: /menu/i })).toHaveAttribute(
      "href",
      "/menu"
    );
    expect(within(quickActions).getByRole("link", { name: /instagram/i })).toHaveAttribute(
      "href",
      "https://www.instagram.com/88clubcoffee/"
    );
  });

  it("renders every planned route", async () => {
    const routes = [
      ["/menu", /menu asli 88club/i],
      ["/contact", /langsung datang atau dm/i],
      ["/gallery", /suasana 88club/i]
    ] as const;

    for (const [route, heading] of routes) {
      const { unmount } = renderRoute(route);
      await enterSite();
      expect(screen.getByRole("heading", { name: heading })).toBeInTheDocument();
      unmount();
    }
  });

  it("opens and closes the mobile menu", async () => {
    renderRoute("/");
    const user = await enterSite();

    await user.click(screen.getByRole("button", { name: /open menu/i }));
    const mobileNav = screen.getByRole("navigation", { name: /mobile/i });
    expect(within(mobileNav).getByRole("link", { name: "Gallery" })).toBeVisible();
    expect(within(mobileNav).queryByRole("link", { name: "About" })).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /close menu/i }));
    await waitForElementToBeRemoved(() =>
      screen.queryByRole("navigation", { name: /mobile/i })
    );
  });

  it("replaces the contact form with direct cafe action links", async () => {
    renderRoute("/contact");
    await enterSite();

    expect(screen.queryByRole("button", { name: /send message/i })).not.toBeInTheDocument();
    expect(screen.queryByLabelText(/email/i)).not.toBeInTheDocument();
    expect(screen.getAllByRole("link", { name: /buka maps/i })[0]).toHaveAttribute(
      "href",
      googleMapsUrl
    );
    expect(screen.getByRole("link", { name: /lihat instagram/i })).toHaveAttribute(
      "href",
      "https://www.instagram.com/88clubcoffee/"
    );
  });

  it("does not expose table reservation language", () => {
    const routes = ["/", "/menu", "/contact", "/gallery"];

    return routes.reduce(async (previous, route) => {
      await previous;
      const { container, unmount } = renderRoute(route);
      await enterSite();
      expect(container).not.toHaveTextContent(
        /reserve table|book a table|reservation|clear vision|little ceremony|legacy|coffee rituals|community tastings/i
      );
      unmount();
    }, Promise.resolve());
  });

  it("prioritizes the uploaded menu image holder and real 88club items", async () => {
    renderRoute("/menu");
    await enterSite();

    expect(screen.queryByRole("link", { name: "About" })).not.toBeInTheDocument();
    expect(
      screen.getByRole("img", { name: /88club full menu board/i })
    ).toBeInTheDocument();
    expect(screen.getByTestId("menu-glass-holder")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /kopi susu club/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /indomie telor/i })).toBeInTheDocument();
    expect(screen.queryByText(/signature latte/i)).not.toBeInTheDocument();
  });

  it("shows the updated owner-provided cafe details on the contact page", async () => {
    renderRoute("/contact");
    await enterSite();

    const details = screen.getByLabelText(/cafe details/i);

    expect(within(details).getByText(/Open/i)).toBeInTheDocument();
    expect(within(details).getByText(/04 pm - 01 am/i)).toBeInTheDocument();
    expect(within(details).getByText(/Thursday : OFF/i)).toBeInTheDocument();
    expect(within(details).getByText(/@kedaisrirejeki888/i)).toBeInTheDocument();
    expect(within(details).getByRole("link", { name: /google maps/i })).toHaveAttribute(
      "href",
      googleMapsUrl
    );
  });
});
