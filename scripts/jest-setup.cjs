jest.mock("next/navigation", () => ({
    ...jest.requireActual("next/navigation"),
    useRouter: () => ({ push: jest.fn() }),
}));
jest.mock("next/dynamic", () => () => () => null);
