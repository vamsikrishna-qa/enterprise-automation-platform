import { ILogger } from "./ILogger";
import { WinstonLogger } from "./WinstonLogger";

export class LoggerFactory {

   private static instance: ILogger | null = null;

    private constructor() {
        // Prevent instantiation
    }

    public static getLogger(): ILogger {

        if (!LoggerFactory.instance) {
            LoggerFactory.instance = new WinstonLogger();
        }

        return LoggerFactory.instance;
    }
}