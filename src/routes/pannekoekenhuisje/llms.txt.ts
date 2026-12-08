import { mainLlms, txt } from '../../lib/llms';

export const GET = async () => txt(await mainLlms());
