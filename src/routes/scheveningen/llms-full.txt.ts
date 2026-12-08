import { locationLlms, txt } from '../../lib/llms';

export const GET = async () => txt(await locationLlms('scheveningen', true));
