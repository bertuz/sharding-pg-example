import { sql, SQL } from "bun";
import HashRing from "hashring";
import crypto from 'crypto';

const clients = {
	"5432":	`postgres://postgres:password@localhost:5432/postgres`,
	"5433":	`postgres://postgres:password@localhost:5433/postgres`,
	"5434":	`postgres://postgres:password@localhost:5434/postgres`
} as const;

const connect = async (db: keyof typeof clients) => {
	return new SQL(clients[db]);
};


const hashRing = new HashRing();
Object.keys(clients).forEach((port) => hashRing.add(port));


const server = Bun.serve({
	port: 3000,
	routes: {
		"/:urlId": {
			GET: async(req) => {
				const urlId = req.params.urlId;
				const server = hashRing.get(urlId);
				const client = await connect(server);
				const res = await client`SELECT url from url_table WHERE url_id = ${urlId}`;

				if(res[0]?.url === undefined) {
					return Promise.resolve(new Response());
				}

				return Promise.resolve(new Response(res[0].url));
			},
		},
		"/": {

			POST: async(req) => {
				const url = new URL(req.url);
				const qurl = url.searchParams.get('url');

				// we need to get a hash
				const hash = crypto.createHash("sha256").update(qurl).digest("base64");
				
				const urlId = hash.substr(0,5);

				const server = hashRing.get(urlId);
				const client = await connect(server);
				const res = await client`INSERT INTO url_table (URL, URL_ID) VALUES(${qurl},${urlId})`;

				return Promise.resolve(new Response('urlId ' + urlId + ' server '+ server));

			}
		}
	}
});

console.log(`Listening on ${server.url}`);
