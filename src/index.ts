let arrayNumber: (number)[] = [50, 10, 20, 60, 88, 55, 14, 47];

let numStrBoolArray: (number | string | boolean)[] = ["nikoo", 32, true];

let nameAge: [string, number] = ["Johnny Silverhand", 50];

let namesAges: [string, number, Accesses[]][] = [
    ["Arthur Morgan", 37, ["read", "create", "delete", "edit"]],
    ["Ducth Van der lind", 55, ["read", "write"]],
    ["Hosea", 68, ["create", "delete", "edit"]]
];

const userInfo: {
    id: number,
    name: string;
    lName: string;
    mobileNumber: number,
    address: {
        city: string,
        country: string,
        zipCode: number | null,
    },
    isActive: boolean,
    number?: number,
    age: number | null,
} = {
    id: 10,
    name: 'Nikoo',
    lName: 'Aghdasi',
    age: 32,
    mobileNumber: 9120228260,
    address: {
        city: "Tehran",
        country: "Iran",
        zipCode: null,
    },
    isActive: true,
    number: 2122294062
}
/////////////////////////////Practice 1
interface User {
    id: number;
    firstName: string;
    lastName: string;
    number: number;
    age?: number;
    email?: string;
    isActive: boolean;
    createdAt: Date;
    address: {
        city: string;
        country: string;
        zipCode: number | null;
    }
}

type CreatedUserInput = Omit<User, "id" | "createdAt">;

type UpdateUserInput = Partial<Omit<User, "id" | "createdAt">>;

let users: User[] = [];
let nextId = 1;

function createUser(input: CreatedUserInput): User {
    const newUser: User = {
        id: nextId++,
        createdAt: new Date(),
        ...input,
    }
    users.push(newUser);
    return newUser;
}

function getAllUsers(): User[] {
    return users;
}

function getUserById(id: number): User | undefined {
    return users.find((u) => { u.id === id })
}

function getUserByName(name: string): User[] {
    const q = name.toLocaleLowerCase();
    return users.filter((u) =>
        u.firstName.toLowerCase().includes(q) ||
        u.lastName.toLocaleLowerCase().includes(q)
    );
}

function updateUser(id: number, changes: UpdateUserInput): User | undefined {
    const user = getUserById(id);
    if (!user) return;

    Object.assign(user, changes);
    return user;
}

function deleteUser(id: number): boolean {
    const index = users.findIndex(u => u.id === id);
    if (index === -1) return false;

    users.splice(index, 1);
    return true
}

const nikoo = createUser({
    firstName: "nikoo",
    lastName: "Agdasi",
    isActive: true,
    number: 9120228260,
    address: {
        city: "tehran",
        country: "Iran",
        zipCode: 9885
    }
})

const ali = createUser({
    firstName: "Kamyar",
    lastName: "Ahmadi",
    isActive: false,
    number: 9121783139,
    address: {
        city: "Tabriz",
        country: "Iran",
        zipCode: 78552
    }
})

const arthur = createUser({
    firstName: "Arthur",
    lastName: "Morgan",
    isActive: true,
    age: 37,
    number: 1178586587,
    address: {
        city: "CA",
        country: "USA",
        zipCode: 445823
    }
})

const johnny = createUser({
    firstName: "Jonny",
    lastName: "Silverhand",
    isActive: false,
    age: 55,
    email: "johnnySArasaka@nc.com",
    number: 154789354,
    address: {
        city: "Night City",
        country: "USA",
        zipCode: 3654
    }
})

const dutch = createUser({
    firstName: "Dutch",
    lastName: "Van der lind",
    isActive: true,
    age: 65,
    number: 22547622875,
    address: {
        city: "CA",
        country: "USA",
        zipCode: 655585
    }
})

updateUser(dutch.id, { age: 70 });

console.log(getAllUsers());
console.log(getUserByName("nikoo"));
console.log(deleteUser(nikoo.id));
