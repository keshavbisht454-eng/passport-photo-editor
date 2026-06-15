import type * as types from './types';
import type { ConfigOptions, FetchResponse } from 'api/dist/core';
import Oas from 'oas';
import APICore from 'api/dist/core';
declare class SDK {
    spec: Oas;
    core: APICore;
    constructor();
    /**
     * Optionally configure various options that the SDK allows.
     *
     * @param config Object of supported SDK options and toggles.
     * @param config.timeout Override the default `fetch` request timeout of 30 seconds. This number
     * should be represented in milliseconds.
     */
    config(config: ConfigOptions): void;
    /**
     * If the API you're using requires authentication you can supply the required credentials
     * through this method and the library will magically determine how they should be used
     * within your API request.
     *
     * With the exception of OpenID and MutualTLS, it supports all forms of authentication
     * supported by the OpenAPI specification.
     *
     * @example <caption>HTTP Basic auth</caption>
     * sdk.auth('username', 'password');
     *
     * @example <caption>Bearer tokens (HTTP or OAuth 2)</caption>
     * sdk.auth('myBearerToken');
     *
     * @example <caption>API Keys</caption>
     * sdk.auth('myApiKey');
     *
     * @see {@link https://spec.openapis.org/oas/v3.0.3#fixed-fields-22}
     * @see {@link https://spec.openapis.org/oas/v3.1.0#fixed-fields-22}
     * @param values Your auth credentials for the API; can specify up to two strings or numbers.
     */
    auth(...values: string[] | number[]): this;
    /**
     * If the API you're using offers alternate server URLs, and server variables, you can tell
     * the SDK which one to use with this method. To use it you can supply either one of the
     * server URLs that are contained within the OpenAPI definition (along with any server
     * variables), or you can pass it a fully qualified URL to use (that may or may not exist
     * within the OpenAPI definition).
     *
     * @example <caption>Server URL with server variables</caption>
     * sdk.server('https://{region}.api.example.com/{basePath}', {
     *   name: 'eu',
     *   basePath: 'v14',
     * });
     *
     * @example <caption>Fully qualified server URL</caption>
     * sdk.server('https://eu.api.example.com/v14');
     *
     * @param url Server URL
     * @param variables An object of variables to replace into the server URL.
     */
    server(url: string, variables?: {}): void;
    /**
     * Discover the magic of seamless background removal with our removebg service, powered by
     * cutting-edge AI technology. Our sophisticated algorithm effortlessly identifies and
     * isolates the foreground,  ensuring every detail from the delicate intricacies of jewelry
     * to the finest strands of hair is captured with unparalleled precision.  Designed to
     * excel across a vast array of use cases, our service guarantees immaculate cutouts,
     * whether for professional product photos, dynamic campaign graphics, or personal images
     * meant for creative exploration.  Experience flawless edges and exceptional detail
     * preservation every time, elevating your images beyond the ordinary.
     *
     * @summary Remove & Change Background
     * @throws FetchError<400, types.ImageRemoveBackgroundResponse400> Bad Request
     * @throws FetchError<401, types.ImageRemoveBackgroundResponse401> Unauthorized
     * @throws FetchError<402, types.ImageRemoveBackgroundResponse402> Payment Required
     * @throws FetchError<403, types.ImageRemoveBackgroundResponse403> Forbidden
     * @throws FetchError<404, types.ImageRemoveBackgroundResponse404> Not Found
     * @throws FetchError<405, types.ImageRemoveBackgroundResponse405> Method Not Allowed
     * @throws FetchError<413, types.ImageRemoveBackgroundResponse413> Request Entity Too Large
     * @throws FetchError<415, types.ImageRemoveBackgroundResponse415> Unsupported Media Type
     * @throws FetchError<422, types.ImageRemoveBackgroundResponse422> Unprocessable Entity
     * @throws FetchError<429, types.ImageRemoveBackgroundResponse429> Too Many Requests
     * @throws FetchError<431, types.ImageRemoveBackgroundResponse431> Request Header Fields Too Large
     * @throws FetchError<500, types.ImageRemoveBackgroundResponse500> Internal Server Error
     * @throws FetchError<503, types.ImageRemoveBackgroundResponse503> Service Unavailable
     */
    imageRemoveBackground(body?: types.ImageRemoveBackgroundBodyParam): Promise<FetchResponse<200, types.ImageRemoveBackgroundResponse200>>;
    /**
     * The *upscale* service increases the resolutions of an image by a given upscale factor,
     * without increasing its file size. Upscale increases the quality and resolution of your
     * photos by leveraging predictive and generative AI to add pixels to your image. It works
     * especially well on images without noise.
     *
     * @summary Upscale
     * @throws FetchError<400, types.ImageUpscaleResponse400> Bad Request
     * @throws FetchError<401, types.ImageUpscaleResponse401> Unauthorized
     * @throws FetchError<402, types.ImageUpscaleResponse402> Payment Required
     * @throws FetchError<403, types.ImageUpscaleResponse403> Forbidden
     * @throws FetchError<404, types.ImageUpscaleResponse404> Not Found
     * @throws FetchError<405, types.ImageUpscaleResponse405> Method Not Allowed
     * @throws FetchError<413, types.ImageUpscaleResponse413> Request Entity Too Large
     * @throws FetchError<415, types.ImageUpscaleResponse415> Unsupported Media Type
     * @throws FetchError<422, types.ImageUpscaleResponse422> Unprocessable Entity
     * @throws FetchError<429, types.ImageUpscaleResponse429> Too Many Requests
     * @throws FetchError<431, types.ImageUpscaleResponse431> Request Header Fields Too Large
     * @throws FetchError<500, types.ImageUpscaleResponse500> Internal Server Error
     * @throws FetchError<503, types.ImageUpscaleResponse503> Service Unavailable
     */
    imageUpscale(body: types.ImageUpscaleBodyParam): Promise<FetchResponse<200, types.ImageUpscaleResponse200>>;
    /**
     * *Upscale Ultra* is a new upscaling technique which does upscaling with noise
     * suppression. It works well on images with faces, small resolution images, stickers and
     * objects with geometric shapes and clear edges. Upscale ultra increases the quality and
     * resolution of low quality photos by leveraging predictive and generative AI technology
     * in order to "complete" missing pixels for a best in class smoothing and enhancement
     * effect. It works especially good on small resolution images with faces.
     *
     * @summary Ultra Upscale
     * @throws FetchError<400, types.ImageUltraUpscaleResponse400> Bad Request
     * @throws FetchError<401, types.ImageUltraUpscaleResponse401> Unauthorized
     * @throws FetchError<402, types.ImageUltraUpscaleResponse402> Payment Required
     * @throws FetchError<403, types.ImageUltraUpscaleResponse403> Forbidden
     * @throws FetchError<404, types.ImageUltraUpscaleResponse404> Not Found
     * @throws FetchError<405, types.ImageUltraUpscaleResponse405> Method Not Allowed
     * @throws FetchError<413, types.ImageUltraUpscaleResponse413> Request Entity Too Large
     * @throws FetchError<415, types.ImageUltraUpscaleResponse415> Unsupported Media Type
     * @throws FetchError<422, types.ImageUltraUpscaleResponse422> Unprocessable Entity
     * @throws FetchError<429, types.ImageUltraUpscaleResponse429> Too Many Requests
     * @throws FetchError<431, types.ImageUltraUpscaleResponse431> Request Header Fields Too Large
     * @throws FetchError<500, types.ImageUltraUpscaleResponse500> Internal Server Error
     * @throws FetchError<503, types.ImageUltraUpscaleResponse503> Service Unavailable
     */
    imageUltraUpscale(body?: types.ImageUltraUpscaleBodyParam): Promise<FetchResponse<200, types.ImageUltraUpscaleResponse200> | FetchResponse<202, types.ImageUltraUpscaleResponse202>>;
    /**
     * Use this method, along with transaction_id, to retrieve the upscale ultra finished image
     * if the transformation was done asynchronously.
     *
     * @summary Get the Ultra Upscale result
     * @throws FetchError<400, types.ImageUltraUpscaleGetresultResponse400> Bad Request
     * @throws FetchError<401, types.ImageUltraUpscaleGetresultResponse401> Unauthorized
     * @throws FetchError<402, types.ImageUltraUpscaleGetresultResponse402> Payment Required
     * @throws FetchError<403, types.ImageUltraUpscaleGetresultResponse403> Forbidden
     * @throws FetchError<404, types.ImageUltraUpscaleGetresultResponse404> Not Found
     * @throws FetchError<405, types.ImageUltraUpscaleGetresultResponse405> Method Not Allowed
     * @throws FetchError<413, types.ImageUltraUpscaleGetresultResponse413> Request Entity Too Large
     * @throws FetchError<415, types.ImageUltraUpscaleGetresultResponse415> Unsupported Media Type
     * @throws FetchError<422, types.ImageUltraUpscaleGetresultResponse422> Unprocessable Entity
     * @throws FetchError<429, types.ImageUltraUpscaleGetresultResponse429> Too Many Requests
     * @throws FetchError<431, types.ImageUltraUpscaleGetresultResponse431> Request Header Fields Too Large
     * @throws FetchError<500, types.ImageUltraUpscaleGetresultResponse500> Internal Server Error
     * @throws FetchError<503, types.ImageUltraUpscaleGetresultResponse503> Service Unavailable
     */
    imageUltraUpscaleGetresult(metadata: types.ImageUltraUpscaleGetresultMetadataParam): Promise<FetchResponse<200, types.ImageUltraUpscaleGetresultResponse200> | FetchResponse<202, types.ImageUltraUpscaleGetresultResponse202>>;
    /**
     * *Ultra enhance* is a new upscaling technique with a generative model which provides high
     * frequency detail. It works well on images without noise and preserves details in a
     * superior way.
     * **Limitations:**
     *
     *  **Minimums/Maximums:**
     *    * Up to 64Mpx output images
     *
     *  **Examples:**
     *    Examples of where ultra enhance can be utilized include the following:
     *    * Low resolution images
     *    * Images that need smoothing and realistic details
     *    * To de-noise an image
     *    * Works best with the Face Enhance service
     *
     *  **Source Image:**
     *    If you plan to upscale enhance an image several times, we recommend you first upload
     * the source image using the *Upload* method and then use the reference image ID.
     * Otherwise, you can source the image by providing a file or a URL to an online image.
     *
     * @summary Ultra Enhance
     * @throws FetchError<400, types.ImageUltraEnhanceResponse400> Bad Request
     * @throws FetchError<401, types.ImageUltraEnhanceResponse401> Unauthorized
     * @throws FetchError<402, types.ImageUltraEnhanceResponse402> Payment Required
     * @throws FetchError<403, types.ImageUltraEnhanceResponse403> Forbidden
     * @throws FetchError<404, types.ImageUltraEnhanceResponse404> Not Found
     * @throws FetchError<405, types.ImageUltraEnhanceResponse405> Method Not Allowed
     * @throws FetchError<413, types.ImageUltraEnhanceResponse413> Request Entity Too Large
     * @throws FetchError<415, types.ImageUltraEnhanceResponse415> Unsupported Media Type
     * @throws FetchError<422, types.ImageUltraEnhanceResponse422> Unprocessable Entity
     * @throws FetchError<429, types.ImageUltraEnhanceResponse429> Too Many Requests
     * @throws FetchError<431, types.ImageUltraEnhanceResponse431> Request Header Fields Too Large
     * @throws FetchError<500, types.ImageUltraEnhanceResponse500> Internal Server Error
     * @throws FetchError<503, types.ImageUltraEnhanceResponse503> Service Unavailable
     */
    imageUltraEnhance(body?: types.ImageUltraEnhanceBodyParam): Promise<FetchResponse<200, types.ImageUltraEnhanceResponse200>>;
    /**
     * With our *enhance face* tool, you can turn your old, blurry photos into clear portraits
     * and selfies. ur AI technology will find faces, perform restoration and do color
     * enhancement simultaneously. It will improve the skin texture and sharpen details while
     * keeping a good balance of realness and fidelity with much less artifacts.
     *
     * @summary Face Enhancement
     * @throws FetchError<400, types.ImageFaceEnhanceResponse400> Bad Request
     * @throws FetchError<401, types.ImageFaceEnhanceResponse401> Unauthorized
     * @throws FetchError<402, types.ImageFaceEnhanceResponse402> Payment Required
     * @throws FetchError<403, types.ImageFaceEnhanceResponse403> Forbidden
     * @throws FetchError<404, types.ImageFaceEnhanceResponse404> Not Found
     * @throws FetchError<405, types.ImageFaceEnhanceResponse405> Method Not Allowed
     * @throws FetchError<413, types.ImageFaceEnhanceResponse413> Request Entity Too Large
     * @throws FetchError<415, types.ImageFaceEnhanceResponse415> Unsupported Media Type
     * @throws FetchError<422, types.ImageFaceEnhanceResponse422> Unprocessable Entity
     * @throws FetchError<429, types.ImageFaceEnhanceResponse429> Too Many Requests
     * @throws FetchError<431, types.ImageFaceEnhanceResponse431> Request Header Fields Too Large
     * @throws FetchError<500, types.ImageFaceEnhanceResponse500> Internal Server Error
     * @throws FetchError<503, types.ImageFaceEnhanceResponse503> Service Unavailable
     */
    imageFaceEnhance(body?: types.ImageFaceEnhanceBodyParam): Promise<FetchResponse<200, types.ImageFaceEnhanceResponse200>>;
    /**
     * This service retrieves a list of supported effects.
     *
     * @summary Effect Names
     * @throws FetchError<400, types.ImageListEffectNamesResponse400> Bad Request
     * @throws FetchError<401, types.ImageListEffectNamesResponse401> Unauthorized
     * @throws FetchError<402, types.ImageListEffectNamesResponse402> Payment Required
     * @throws FetchError<403, types.ImageListEffectNamesResponse403> Forbidden
     * @throws FetchError<404, types.ImageListEffectNamesResponse404> Not Found
     * @throws FetchError<405, types.ImageListEffectNamesResponse405> Method Not Allowed
     * @throws FetchError<413, types.ImageListEffectNamesResponse413> Request Entity Too Large
     * @throws FetchError<415, types.ImageListEffectNamesResponse415> Unsupported Media Type
     * @throws FetchError<422, types.ImageListEffectNamesResponse422> Unprocessable Entity
     * @throws FetchError<429, types.ImageListEffectNamesResponse429> Too Many Requests
     * @throws FetchError<431, types.ImageListEffectNamesResponse431> Request Header Fields Too Large
     * @throws FetchError<500, types.ImageListEffectNamesResponse500> Internal Server Error
     * @throws FetchError<503, types.ImageListEffectNamesResponse503> Service Unavailable
     */
    imageListEffectNames(): Promise<FetchResponse<200, types.ImageListEffectNamesResponse200>>;
    /**
     * With the *effects* service you can apply up to 24 different effects to an image.
     *
     * @summary Effects
     * @throws FetchError<400, types.ImageApplyEffectResponse400> Bad Request
     * @throws FetchError<401, types.ImageApplyEffectResponse401> Unauthorized
     * @throws FetchError<402, types.ImageApplyEffectResponse402> Payment Required
     * @throws FetchError<403, types.ImageApplyEffectResponse403> Forbidden
     * @throws FetchError<404, types.ImageApplyEffectResponse404> Not Found
     * @throws FetchError<405, types.ImageApplyEffectResponse405> Method Not Allowed
     * @throws FetchError<413, types.ImageApplyEffectResponse413> Request Entity Too Large
     * @throws FetchError<415, types.ImageApplyEffectResponse415> Unsupported Media Type
     * @throws FetchError<422, types.ImageApplyEffectResponse422> Unprocessable Entity
     * @throws FetchError<429, types.ImageApplyEffectResponse429> Too Many Requests
     * @throws FetchError<431, types.ImageApplyEffectResponse431> Request Header Fields Too Large
     * @throws FetchError<500, types.ImageApplyEffectResponse500> Internal Server Error
     * @throws FetchError<503, types.ImageApplyEffectResponse503> Service Unavailable
     */
    imageApplyEffect(body: types.ImageApplyEffectBodyParam): Promise<FetchResponse<200, types.ImageApplyEffectResponse200>>;
    /**
     * The *effects previews* service applies an effect to a given input image and returns a
     * preview (i.e., thumbnail) of the effect.
     *
     * @summary Effect Previews
     * @throws FetchError<400, types.ImageCreateEffectPreviewsResponse400> Bad Request
     * @throws FetchError<401, types.ImageCreateEffectPreviewsResponse401> Unauthorized
     * @throws FetchError<402, types.ImageCreateEffectPreviewsResponse402> Payment Required
     * @throws FetchError<403, types.ImageCreateEffectPreviewsResponse403> Forbidden
     * @throws FetchError<404, types.ImageCreateEffectPreviewsResponse404> Not Found
     * @throws FetchError<405, types.ImageCreateEffectPreviewsResponse405> Method Not Allowed
     * @throws FetchError<413, types.ImageCreateEffectPreviewsResponse413> Request Entity Too Large
     * @throws FetchError<415, types.ImageCreateEffectPreviewsResponse415> Unsupported Media Type
     * @throws FetchError<422, types.ImageCreateEffectPreviewsResponse422> Unprocessable Entity
     * @throws FetchError<429, types.ImageCreateEffectPreviewsResponse429> Too Many Requests
     * @throws FetchError<431, types.ImageCreateEffectPreviewsResponse431> Request Header Fields Too Large
     * @throws FetchError<500, types.ImageCreateEffectPreviewsResponse500> Internal Server Error
     * @throws FetchError<503, types.ImageCreateEffectPreviewsResponse503> Service Unavailable
     */
    imageCreateEffectPreviews(body: types.ImageCreateEffectPreviewsBodyParam): Promise<FetchResponse<200, types.ImageCreateEffectPreviewsResponse200>>;
    /**
     * Apply a laser engraving effect to your stickers.
     *
     * @summary Laser Engraving Effect
     * @throws FetchError<400, types.ImageApplyLaserEngravingEffectResponse400> Bad Request
     * @throws FetchError<401, types.ImageApplyLaserEngravingEffectResponse401> Unauthorized
     * @throws FetchError<402, types.ImageApplyLaserEngravingEffectResponse402> Payment Required
     * @throws FetchError<403, types.ImageApplyLaserEngravingEffectResponse403> Forbidden
     * @throws FetchError<404, types.ImageApplyLaserEngravingEffectResponse404> Not Found
     * @throws FetchError<405, types.ImageApplyLaserEngravingEffectResponse405> Method Not Allowed
     * @throws FetchError<413, types.ImageApplyLaserEngravingEffectResponse413> Request Entity Too Large
     * @throws FetchError<415, types.ImageApplyLaserEngravingEffectResponse415> Unsupported Media Type
     * @throws FetchError<422, types.ImageApplyLaserEngravingEffectResponse422> Unprocessable Entity
     * @throws FetchError<429, types.ImageApplyLaserEngravingEffectResponse429> Too Many Requests
     * @throws FetchError<431, types.ImageApplyLaserEngravingEffectResponse431> Request Header Fields Too Large
     * @throws FetchError<500, types.ImageApplyLaserEngravingEffectResponse500> Internal Server Error
     * @throws FetchError<503, types.ImageApplyLaserEngravingEffectResponse503> Service Unavailable
     */
    imageApplyLaserEngravingEffect(body?: types.ImageApplyLaserEngravingEffectBodyParam): Promise<FetchResponse<200, types.ImageApplyLaserEngravingEffectResponse200>>;
    /**
     * This service retrieves the list of supported AI effects.
     *
     * @summary AI Effect Names
     * @throws FetchError<400, types.ImageListAiEffectNamesResponse400> Bad Request
     * @throws FetchError<401, types.ImageListAiEffectNamesResponse401> Unauthorized
     * @throws FetchError<402, types.ImageListAiEffectNamesResponse402> Payment Required
     * @throws FetchError<403, types.ImageListAiEffectNamesResponse403> Forbidden
     * @throws FetchError<404, types.ImageListAiEffectNamesResponse404> Not Found
     * @throws FetchError<405, types.ImageListAiEffectNamesResponse405> Method Not Allowed
     * @throws FetchError<413, types.ImageListAiEffectNamesResponse413> Request Entity Too Large
     * @throws FetchError<415, types.ImageListAiEffectNamesResponse415> Unsupported Media Type
     * @throws FetchError<422, types.ImageListAiEffectNamesResponse422> Unprocessable Entity
     * @throws FetchError<429, types.ImageListAiEffectNamesResponse429> Too Many Requests
     * @throws FetchError<431, types.ImageListAiEffectNamesResponse431> Request Header Fields Too Large
     * @throws FetchError<500, types.ImageListAiEffectNamesResponse500> Internal Server Error
     * @throws FetchError<503, types.ImageListAiEffectNamesResponse503> Service Unavailable
     */
    imageListAiEffectNames(): Promise<FetchResponse<200, types.ImageListAiEffectNamesResponse200>>;
    /**
     * With the *AI Effects* service you can apply up to 40+ different AI effects to an image.
     *
     * @summary AI Effects
     * @throws FetchError<400, types.ImageApplyAiEffectResponse400> Bad Request
     * @throws FetchError<401, types.ImageApplyAiEffectResponse401> Unauthorized
     * @throws FetchError<402, types.ImageApplyAiEffectResponse402> Payment Required
     * @throws FetchError<403, types.ImageApplyAiEffectResponse403> Forbidden
     * @throws FetchError<404, types.ImageApplyAiEffectResponse404> Not Found
     * @throws FetchError<405, types.ImageApplyAiEffectResponse405> Method Not Allowed
     * @throws FetchError<413, types.ImageApplyAiEffectResponse413> Request Entity Too Large
     * @throws FetchError<415, types.ImageApplyAiEffectResponse415> Unsupported Media Type
     * @throws FetchError<422, types.ImageApplyAiEffectResponse422> Unprocessable Entity
     * @throws FetchError<429, types.ImageApplyAiEffectResponse429> Too Many Requests
     * @throws FetchError<431, types.ImageApplyAiEffectResponse431> Request Header Fields Too Large
     * @throws FetchError<500, types.ImageApplyAiEffectResponse500> Internal Server Error
     * @throws FetchError<503, types.ImageApplyAiEffectResponse503> Service Unavailable
     */
    imageApplyAiEffect(body: types.ImageApplyAiEffectBodyParam): Promise<FetchResponse<200, types.ImageApplyAiEffectResponse200>>;
    /**
     * The *adjust* service applies adjustments to an input image. There are 11 different
     * adjustments in all available. The adjust service can be used with all photo types.
     *
     * @summary Adjust
     * @throws FetchError<400, types.ImageAdjustResponse400> Bad Request
     * @throws FetchError<401, types.ImageAdjustResponse401> Unauthorized
     * @throws FetchError<402, types.ImageAdjustResponse402> Payment Required
     * @throws FetchError<403, types.ImageAdjustResponse403> Forbidden
     * @throws FetchError<404, types.ImageAdjustResponse404> Not Found
     * @throws FetchError<405, types.ImageAdjustResponse405> Method Not Allowed
     * @throws FetchError<413, types.ImageAdjustResponse413> Request Entity Too Large
     * @throws FetchError<415, types.ImageAdjustResponse415> Unsupported Media Type
     * @throws FetchError<422, types.ImageAdjustResponse422> Unprocessable Entity
     * @throws FetchError<429, types.ImageAdjustResponse429> Too Many Requests
     * @throws FetchError<431, types.ImageAdjustResponse431> Request Header Fields Too Large
     * @throws FetchError<500, types.ImageAdjustResponse500> Internal Server Error
     * @throws FetchError<503, types.ImageAdjustResponse503> Service Unavailable
     */
    imageAdjust(body?: types.ImageAdjustBodyParam): Promise<FetchResponse<200, types.ImageAdjustResponse200>>;
    /**
     * Use AI to define the segment that should be blurred, e.g. foreground or background,
     * faces or car plates.
     *
     * @summary Selective Blur
     * @throws FetchError<400, types.ImageSelectiveBlurResponse400> Bad Request
     * @throws FetchError<401, types.ImageSelectiveBlurResponse401> Unauthorized
     * @throws FetchError<402, types.ImageSelectiveBlurResponse402> Payment Required
     * @throws FetchError<403, types.ImageSelectiveBlurResponse403> Forbidden
     * @throws FetchError<404, types.ImageSelectiveBlurResponse404> Not Found
     * @throws FetchError<405, types.ImageSelectiveBlurResponse405> Method Not Allowed
     * @throws FetchError<413, types.ImageSelectiveBlurResponse413> Request Entity Too Large
     * @throws FetchError<415, types.ImageSelectiveBlurResponse415> Unsupported Media Type
     * @throws FetchError<422, types.ImageSelectiveBlurResponse422> Unprocessable Entity
     * @throws FetchError<429, types.ImageSelectiveBlurResponse429> Too Many Requests
     * @throws FetchError<431, types.ImageSelectiveBlurResponse431> Request Header Fields Too Large
     * @throws FetchError<500, types.ImageSelectiveBlurResponse500> Internal Server Error
     * @throws FetchError<503, types.ImageSelectiveBlurResponse503> Service Unavailable
     */
    imageSelectiveBlur(body: types.ImageSelectiveBlurBodyParam): Promise<FetchResponse<200, types.ImageSelectiveBlurResponse200>>;
    /**
     * The *color transfer* tool transfers the color style from a reference image to the target
     * image.
     *
     * @summary Color Transfer
     * @throws FetchError<400, types.ImageTransferColorResponse400> Bad Request
     * @throws FetchError<401, types.ImageTransferColorResponse401> Unauthorized
     * @throws FetchError<402, types.ImageTransferColorResponse402> Payment Required
     * @throws FetchError<403, types.ImageTransferColorResponse403> Forbidden
     * @throws FetchError<404, types.ImageTransferColorResponse404> Not Found
     * @throws FetchError<405, types.ImageTransferColorResponse405> Method Not Allowed
     * @throws FetchError<413, types.ImageTransferColorResponse413> Request Entity Too Large
     * @throws FetchError<415, types.ImageTransferColorResponse415> Unsupported Media Type
     * @throws FetchError<422, types.ImageTransferColorResponse422> Unprocessable Entity
     * @throws FetchError<429, types.ImageTransferColorResponse429> Too Many Requests
     * @throws FetchError<431, types.ImageTransferColorResponse431> Request Header Fields Too Large
     * @throws FetchError<500, types.ImageTransferColorResponse500> Internal Server Error
     * @throws FetchError<503, types.ImageTransferColorResponse503> Service Unavailable
     */
    imageTransferColor(body?: types.ImageTransferColorBodyParam): Promise<FetchResponse<200, types.ImageTransferColorResponse200>>;
    /**
     * The *style transfer* tool transfers a style from a reference image to a content image.
     * The smart algorithm blends the two images together so the output looks like the content
     * image, but "painted" in the style of the reference image.
     *
     * @summary Style Transfer
     * @throws FetchError<400, types.ImageTransferStyleResponse400> Bad Request
     * @throws FetchError<401, types.ImageTransferStyleResponse401> Unauthorized
     * @throws FetchError<402, types.ImageTransferStyleResponse402> Payment Required
     * @throws FetchError<403, types.ImageTransferStyleResponse403> Forbidden
     * @throws FetchError<404, types.ImageTransferStyleResponse404> Not Found
     * @throws FetchError<405, types.ImageTransferStyleResponse405> Method Not Allowed
     * @throws FetchError<413, types.ImageTransferStyleResponse413> Request Entity Too Large
     * @throws FetchError<415, types.ImageTransferStyleResponse415> Unsupported Media Type
     * @throws FetchError<422, types.ImageTransferStyleResponse422> Unprocessable Entity
     * @throws FetchError<429, types.ImageTransferStyleResponse429> Too Many Requests
     * @throws FetchError<431, types.ImageTransferStyleResponse431> Request Header Fields Too Large
     * @throws FetchError<500, types.ImageTransferStyleResponse500> Internal Server Error
     * @throws FetchError<503, types.ImageTransferStyleResponse503> Service Unavailable
     */
    imageTransferStyle(body?: types.ImageTransferStyleBodyParam): Promise<FetchResponse<200, types.ImageTransferStyleResponse200>>;
    /**
     * The *masks previews* service applies mask effects to a given input image and returns a
     * preview (i.e., thumbnail) of the effect.
     *
     * @summary Mask Previews
     * @throws FetchError<400, types.ImageCreateMaskPreviewsResponse400> Bad Request
     * @throws FetchError<401, types.ImageCreateMaskPreviewsResponse401> Unauthorized
     * @throws FetchError<402, types.ImageCreateMaskPreviewsResponse402> Payment Required
     * @throws FetchError<403, types.ImageCreateMaskPreviewsResponse403> Forbidden
     * @throws FetchError<404, types.ImageCreateMaskPreviewsResponse404> Not Found
     * @throws FetchError<405, types.ImageCreateMaskPreviewsResponse405> Method Not Allowed
     * @throws FetchError<413, types.ImageCreateMaskPreviewsResponse413> Request Entity Too Large
     * @throws FetchError<415, types.ImageCreateMaskPreviewsResponse415> Unsupported Media Type
     * @throws FetchError<422, types.ImageCreateMaskPreviewsResponse422> Unprocessable Entity
     * @throws FetchError<429, types.ImageCreateMaskPreviewsResponse429> Too Many Requests
     * @throws FetchError<431, types.ImageCreateMaskPreviewsResponse431> Request Header Fields Too Large
     * @throws FetchError<500, types.ImageCreateMaskPreviewsResponse500> Internal Server Error
     * @throws FetchError<503, types.ImageCreateMaskPreviewsResponse503> Service Unavailable
     */
    imageCreateMaskPreviews(body: types.ImageCreateMaskPreviewsBodyParam): Promise<FetchResponse<200, types.ImageCreateMaskPreviewsResponse200>>;
    /**
     * The *masks* service applies a mask to an image.
     *
     * @summary Masks
     * @throws FetchError<400, types.ImageApplyMaskResponse400> Bad Request
     * @throws FetchError<401, types.ImageApplyMaskResponse401> Unauthorized
     * @throws FetchError<402, types.ImageApplyMaskResponse402> Payment Required
     * @throws FetchError<403, types.ImageApplyMaskResponse403> Forbidden
     * @throws FetchError<404, types.ImageApplyMaskResponse404> Not Found
     * @throws FetchError<405, types.ImageApplyMaskResponse405> Method Not Allowed
     * @throws FetchError<413, types.ImageApplyMaskResponse413> Request Entity Too Large
     * @throws FetchError<415, types.ImageApplyMaskResponse415> Unsupported Media Type
     * @throws FetchError<422, types.ImageApplyMaskResponse422> Unprocessable Entity
     * @throws FetchError<429, types.ImageApplyMaskResponse429> Too Many Requests
     * @throws FetchError<431, types.ImageApplyMaskResponse431> Request Header Fields Too Large
     * @throws FetchError<500, types.ImageApplyMaskResponse500> Internal Server Error
     * @throws FetchError<503, types.ImageApplyMaskResponse503> Service Unavailable
     */
    imageApplyMask(body: types.ImageApplyMaskBodyParam): Promise<FetchResponse<200, types.ImageApplyMaskResponse200>>;
    /**
     * This service is now renamed to [Pattern
     * Generator](https://docs.picsart.io/reference/image-generate-pattern). This name is now
     * deprecated and we recommend moving all integratings to using the new name.
     *
     * @summary Texture Generator
     * @throws FetchError<400, types.ImageGenerateTextureResponse400> Bad Request
     * @throws FetchError<401, types.ImageGenerateTextureResponse401> Unauthorized
     * @throws FetchError<402, types.ImageGenerateTextureResponse402> Payment Required
     * @throws FetchError<403, types.ImageGenerateTextureResponse403> Forbidden
     * @throws FetchError<404, types.ImageGenerateTextureResponse404> Not Found
     * @throws FetchError<405, types.ImageGenerateTextureResponse405> Method Not Allowed
     * @throws FetchError<413, types.ImageGenerateTextureResponse413> Request Entity Too Large
     * @throws FetchError<415, types.ImageGenerateTextureResponse415> Unsupported Media Type
     * @throws FetchError<422, types.ImageGenerateTextureResponse422> Unprocessable Entity
     * @throws FetchError<429, types.ImageGenerateTextureResponse429> Too Many Requests
     * @throws FetchError<431, types.ImageGenerateTextureResponse431> Request Header Fields Too Large
     * @throws FetchError<500, types.ImageGenerateTextureResponse500> Internal Server Error
     * @throws FetchError<503, types.ImageGenerateTextureResponse503> Service Unavailable
     */
    imageGenerateTexture(body?: types.ImageGenerateTextureBodyParam): Promise<FetchResponse<200, types.ImageGenerateTextureResponse200>>;
    /**
     * The *pattern generator* tool generates a background texture pattern for the input image.
     * You can create unlimited patterns from the same source image.
     *
     * @summary Pattern Generator
     * @throws FetchError<400, types.ImageGeneratePatternResponse400> Bad Request
     * @throws FetchError<401, types.ImageGeneratePatternResponse401> Unauthorized
     * @throws FetchError<402, types.ImageGeneratePatternResponse402> Payment Required
     * @throws FetchError<403, types.ImageGeneratePatternResponse403> Forbidden
     * @throws FetchError<404, types.ImageGeneratePatternResponse404> Not Found
     * @throws FetchError<405, types.ImageGeneratePatternResponse405> Method Not Allowed
     * @throws FetchError<413, types.ImageGeneratePatternResponse413> Request Entity Too Large
     * @throws FetchError<415, types.ImageGeneratePatternResponse415> Unsupported Media Type
     * @throws FetchError<422, types.ImageGeneratePatternResponse422> Unprocessable Entity
     * @throws FetchError<429, types.ImageGeneratePatternResponse429> Too Many Requests
     * @throws FetchError<431, types.ImageGeneratePatternResponse431> Request Header Fields Too Large
     * @throws FetchError<500, types.ImageGeneratePatternResponse500> Internal Server Error
     * @throws FetchError<503, types.ImageGeneratePatternResponse503> Service Unavailable
     */
    imageGeneratePattern(body?: types.ImageGeneratePatternBodyParam): Promise<FetchResponse<200, types.ImageGeneratePatternResponse200>>;
    /**
     * With the *vectorizer* tool you can instantly turn your raster image into high quality
     * vector graphic as it converts a PNG image to a SVG image. Using geometric figures, like
     * curves and lines, the vectorizer converts the pixel information of raster input into
     * vector image, which can be enlarged and edited without quality loss.
     *
     * @summary Image Vectorizer
     * @throws FetchError<400, types.ImageVectorizeRasterToSvgResponse400> Bad Request
     * @throws FetchError<401, types.ImageVectorizeRasterToSvgResponse401> Unauthorized
     * @throws FetchError<402, types.ImageVectorizeRasterToSvgResponse402> Payment Required
     * @throws FetchError<403, types.ImageVectorizeRasterToSvgResponse403> Forbidden
     * @throws FetchError<404, types.ImageVectorizeRasterToSvgResponse404> Not Found
     * @throws FetchError<405, types.ImageVectorizeRasterToSvgResponse405> Method Not Allowed
     * @throws FetchError<413, types.ImageVectorizeRasterToSvgResponse413> Request Entity Too Large
     * @throws FetchError<415, types.ImageVectorizeRasterToSvgResponse415> Unsupported Media Type
     * @throws FetchError<422, types.ImageVectorizeRasterToSvgResponse422> Unprocessable Entity
     * @throws FetchError<429, types.ImageVectorizeRasterToSvgResponse429> Too Many Requests
     * @throws FetchError<431, types.ImageVectorizeRasterToSvgResponse431> Request Header Fields Too Large
     * @throws FetchError<500, types.ImageVectorizeRasterToSvgResponse500> Internal Server Error
     * @throws FetchError<503, types.ImageVectorizeRasterToSvgResponse503> Service Unavailable
     */
    imageVectorizeRasterToSvg(body?: types.ImageVectorizeRasterToSvgBodyParam): Promise<FetchResponse<200, types.ImageVectorizeRasterToSvgResponse200>>;
    /**
     * With the *Design Import* tool you can instantly turn your design files (AI, SVG) into a
     * Replay file (Picsart's proprietary project file format) that can be consumed by the
     * [Photo and Video Editor SDK](https://docs.picsart.io/docs/photo-video-editor-overview).
     *
     * Use this to import your existing designs and make them resuable in Picsart.
     *
     * **Suported Formats:** Examples of where the vectorizer can be used include:
     *   * AI (Adobe Illustrator)
     *   * SVG (Scalable Vector Graphics)
     *
     * @summary Design Import (beta)
     * @throws FetchError<400, types.ImageDesignImportResponse400> Bad Request
     * @throws FetchError<401, types.ImageDesignImportResponse401> Unauthorized
     * @throws FetchError<402, types.ImageDesignImportResponse402> Payment Required
     * @throws FetchError<403, types.ImageDesignImportResponse403> Forbidden
     * @throws FetchError<404, types.ImageDesignImportResponse404> Not Found
     * @throws FetchError<405, types.ImageDesignImportResponse405> Method Not Allowed
     * @throws FetchError<413, types.ImageDesignImportResponse413> Request Entity Too Large
     * @throws FetchError<415, types.ImageDesignImportResponse415> Unsupported Media Type
     * @throws FetchError<422, types.ImageDesignImportResponse422> Unprocessable Entity
     * @throws FetchError<429, types.ImageDesignImportResponse429> Too Many Requests
     * @throws FetchError<431, types.ImageDesignImportResponse431> Request Header Fields Too Large
     * @throws FetchError<500, types.ImageDesignImportResponse500> Internal Server Error
     * @throws FetchError<503, types.ImageDesignImportResponse503> Service Unavailable
     */
    imageDesignImport(body?: types.ImageDesignImportBodyParam): Promise<FetchResponse<202, types.ImageDesignImportResponse202>>;
    /**
     * Get the result of the Design Import. Use the inference identifier from the POST request
     * to fetch the latest status and result here.
     *
     * @summary Get the Design Import Result
     * @throws FetchError<400, types.ImageDesignImportGetresultResponse400> Bad Request
     * @throws FetchError<401, types.ImageDesignImportGetresultResponse401> Unauthorized
     * @throws FetchError<402, types.ImageDesignImportGetresultResponse402> Payment Required
     * @throws FetchError<403, types.ImageDesignImportGetresultResponse403> Forbidden
     * @throws FetchError<404, types.ImageDesignImportGetresultResponse404> Not Found
     * @throws FetchError<405, types.ImageDesignImportGetresultResponse405> Method Not Allowed
     * @throws FetchError<413, types.ImageDesignImportGetresultResponse413> Request Entity Too Large
     * @throws FetchError<415, types.ImageDesignImportGetresultResponse415> Unsupported Media Type
     * @throws FetchError<422, types.ImageDesignImportGetresultResponse422> Unprocessable Entity
     * @throws FetchError<429, types.ImageDesignImportGetresultResponse429> Too Many Requests
     * @throws FetchError<431, types.ImageDesignImportGetresultResponse431> Request Header Fields Too Large
     * @throws FetchError<500, types.ImageDesignImportGetresultResponse500> Internal Server Error
     * @throws FetchError<503, types.ImageDesignImportGetresultResponse503> Service Unavailable
     */
    imageDesignImportGetresult(metadata: types.ImageDesignImportGetresultMetadataParam): Promise<FetchResponse<200, types.ImageDesignImportGetresultResponse200> | FetchResponse<202, types.ImageDesignImportGetresultResponse202>>;
    /**
     * With the *surface map* tool you can "print" a sticker over an (target) image. Using a
     * mask, the Surfacemap tool maps the sticker pixels using the texture and curves on the
     * target image thus ultimately giving a live-print-preview effect.
     *
     * @summary Surfacemap Image
     * @throws FetchError<400, types.ImageSurfacemapResponse400> Bad Request
     * @throws FetchError<401, types.ImageSurfacemapResponse401> Unauthorized
     * @throws FetchError<402, types.ImageSurfacemapResponse402> Payment Required
     * @throws FetchError<403, types.ImageSurfacemapResponse403> Forbidden
     * @throws FetchError<404, types.ImageSurfacemapResponse404> Not Found
     * @throws FetchError<405, types.ImageSurfacemapResponse405> Method Not Allowed
     * @throws FetchError<413, types.ImageSurfacemapResponse413> Request Entity Too Large
     * @throws FetchError<415, types.ImageSurfacemapResponse415> Unsupported Media Type
     * @throws FetchError<422, types.ImageSurfacemapResponse422> Unprocessable Entity
     * @throws FetchError<429, types.ImageSurfacemapResponse429> Too Many Requests
     * @throws FetchError<431, types.ImageSurfacemapResponse431> Request Header Fields Too Large
     * @throws FetchError<500, types.ImageSurfacemapResponse500> Internal Server Error
     * @throws FetchError<503, types.ImageSurfacemapResponse503> Service Unavailable
     */
    imageSurfacemap(body?: types.ImageSurfacemapBodyParam): Promise<FetchResponse<200, types.ImageSurfacemapResponse200>>;
    /**
     * Add watermark to your image.
     *
     * @summary Add Watermark
     * @throws FetchError<400, types.ImageAddWatermarkResponse400> Bad Request
     * @throws FetchError<401, types.ImageAddWatermarkResponse401> Unauthorized
     * @throws FetchError<402, types.ImageAddWatermarkResponse402> Payment Required
     * @throws FetchError<403, types.ImageAddWatermarkResponse403> Forbidden
     * @throws FetchError<404, types.ImageAddWatermarkResponse404> Not Found
     * @throws FetchError<405, types.ImageAddWatermarkResponse405> Method Not Allowed
     * @throws FetchError<413, types.ImageAddWatermarkResponse413> Request Entity Too Large
     * @throws FetchError<415, types.ImageAddWatermarkResponse415> Unsupported Media Type
     * @throws FetchError<429, types.ImageAddWatermarkResponse429> Too Many Requests
     * @throws FetchError<431, types.ImageAddWatermarkResponse431> Request Header Fields Too Large
     * @throws FetchError<500, types.ImageAddWatermarkResponse500> Internal Server Error
     * @throws FetchError<503, types.ImageAddWatermarkResponse503> Service Unavailable
     */
    imageAddWatermark(body?: types.ImageAddWatermarkBodyParam): Promise<FetchResponse<200, types.ImageAddWatermarkResponse200>>;
    /**
     * The *upload* service is used to upload an image when you want to apply several
     * transformations to it.
     *   By uploading an image first, you'll receive a transaction_id which you can use
     * repeatedly for transformations and thereby avoid having to upload an image for each and
     * every one.
     *   If you're sure you only want to do a single transformation to an image, there's no
     * benefit to using this service. Just jump right to that service.
     *
     *  **Limitations:** Supported source image formats are JPG, PNG, WEBP, TIFF, BMP, MPO,
     * MJPEG, and HEIC (HEIF).
     *
     *  **Source Image:**
     *    You can source the image by providing a file or a URL to an online image.
     *
     * @summary Upload Image
     * @throws FetchError<400, types.ImageUploadResponse400> Bad Request
     * @throws FetchError<401, types.ImageUploadResponse401> Unauthorized
     * @throws FetchError<402, types.ImageUploadResponse402> Payment Required
     * @throws FetchError<403, types.ImageUploadResponse403> Forbidden
     * @throws FetchError<404, types.ImageUploadResponse404> Not Found
     * @throws FetchError<405, types.ImageUploadResponse405> Method Not Allowed
     * @throws FetchError<413, types.ImageUploadResponse413> Request Entity Too Large
     * @throws FetchError<415, types.ImageUploadResponse415> Unsupported Media Type
     * @throws FetchError<422, types.ImageUploadResponse422> Unprocessable Entity
     * @throws FetchError<429, types.ImageUploadResponse429> Too Many Requests
     * @throws FetchError<431, types.ImageUploadResponse431> Request Header Fields Too Large
     * @throws FetchError<500, types.ImageUploadResponse500> Internal Server Error
     * @throws FetchError<503, types.ImageUploadResponse503> Service Unavailable
     */
    imageUpload(body?: types.ImageUploadBodyParam): Promise<FetchResponse<200, types.ImageUploadResponse200>>;
    /**
     * Use the image editing transaction ID to get the result image file URL.
     *
     * @summary Get the Image result
     * @throws FetchError<400, types.ImageGetresultResponse400> Bad Request
     * @throws FetchError<401, types.ImageGetresultResponse401> Unauthorized
     * @throws FetchError<402, types.ImageGetresultResponse402> Payment Required
     * @throws FetchError<403, types.ImageGetresultResponse403> Forbidden
     * @throws FetchError<404, types.ImageGetresultResponse404> Not Found
     * @throws FetchError<405, types.ImageGetresultResponse405> Method Not Allowed
     * @throws FetchError<413, types.ImageGetresultResponse413> Request Entity Too Large
     * @throws FetchError<415, types.ImageGetresultResponse415> Unsupported Media Type
     * @throws FetchError<422, types.ImageGetresultResponse422> Unprocessable Entity
     * @throws FetchError<429, types.ImageGetresultResponse429> Too Many Requests
     * @throws FetchError<431, types.ImageGetresultResponse431> Request Header Fields Too Large
     * @throws FetchError<500, types.ImageGetresultResponse500> Internal Server Error
     * @throws FetchError<503, types.ImageGetresultResponse503> Service Unavailable
     */
    imageGetresult(metadata: types.ImageGetresultMetadataParam): Promise<FetchResponse<200, types.ImageGetresultResponse200>>;
    /**
     * Check your balance of credits.
     *
     * @summary Credits Balance
     * @throws FetchError<400, types.ImageCreditsBalanceResponse400> Bad Request
     * @throws FetchError<401, types.ImageCreditsBalanceResponse401> Unauthorized
     * @throws FetchError<402, types.ImageCreditsBalanceResponse402> Payment Required
     * @throws FetchError<403, types.ImageCreditsBalanceResponse403> Forbidden
     * @throws FetchError<404, types.ImageCreditsBalanceResponse404> Not Found
     * @throws FetchError<405, types.ImageCreditsBalanceResponse405> Method Not Allowed
     * @throws FetchError<413, types.ImageCreditsBalanceResponse413> Request Entity Too Large
     * @throws FetchError<415, types.ImageCreditsBalanceResponse415> Unsupported Media Type
     * @throws FetchError<422, types.ImageCreditsBalanceResponse422> Unprocessable Entity
     * @throws FetchError<429, types.ImageCreditsBalanceResponse429> Too Many Requests
     * @throws FetchError<431, types.ImageCreditsBalanceResponse431> Request Header Fields Too Large
     * @throws FetchError<500, types.ImageCreditsBalanceResponse500> Internal Server Error
     * @throws FetchError<503, types.ImageCreditsBalanceResponse503> Service Unavailable
     */
    imageCreditsBalance(): Promise<FetchResponse<200, types.ImageCreditsBalanceResponse200>>;
    /**
     * The *Edit* service applies basic image editing to an input image. The basic editing
     * operations are resize, crop, flip, rotate and perspective manipulation.
     *
     * @summary Basic Editing
     * @throws FetchError<400, types.ImageEditResponse400> Bad Request
     * @throws FetchError<401, types.ImageEditResponse401> Unauthorized
     * @throws FetchError<402, types.ImageEditResponse402> Payment Required
     * @throws FetchError<403, types.ImageEditResponse403> Forbidden
     * @throws FetchError<404, types.ImageEditResponse404> Not Found
     * @throws FetchError<405, types.ImageEditResponse405> Method Not Allowed
     * @throws FetchError<413, types.ImageEditResponse413> Request Entity Too Large
     * @throws FetchError<415, types.ImageEditResponse415> Unsupported Media Type
     * @throws FetchError<422, types.ImageEditResponse422> Unprocessable Entity
     * @throws FetchError<429, types.ImageEditResponse429> Too Many Requests
     * @throws FetchError<431, types.ImageEditResponse431> Request Header Fields Too Large
     * @throws FetchError<500, types.ImageEditResponse500> Internal Server Error
     * @throws FetchError<503, types.ImageEditResponse503> Service Unavailable
     */
    imageEdit(body?: types.ImageEditBodyParam): Promise<FetchResponse<200, types.ImageEditResponse200>>;
    /**
     * Use AI to define the segment that should be cropped, e.g. foreground or product name
     * (e.g. hat, gloves, boots, etc).
     *
     * @summary Smart Crop
     * @throws FetchError<400, types.ImageSmartCropResponse400> Bad Request
     * @throws FetchError<401, types.ImageSmartCropResponse401> Unauthorized
     * @throws FetchError<402, types.ImageSmartCropResponse402> Payment Required
     * @throws FetchError<403, types.ImageSmartCropResponse403> Forbidden
     * @throws FetchError<404, types.ImageSmartCropResponse404> Not Found
     * @throws FetchError<405, types.ImageSmartCropResponse405> Method Not Allowed
     * @throws FetchError<413, types.ImageSmartCropResponse413> Request Entity Too Large
     * @throws FetchError<415, types.ImageSmartCropResponse415> Unsupported Media Type
     * @throws FetchError<422, types.ImageSmartCropResponse422> Unprocessable Entity
     * @throws FetchError<429, types.ImageSmartCropResponse429> Too Many Requests
     * @throws FetchError<431, types.ImageSmartCropResponse431> Request Header Fields Too Large
     * @throws FetchError<500, types.ImageSmartCropResponse500> Internal Server Error
     * @throws FetchError<503, types.ImageSmartCropResponse503> Service Unavailable
     */
    imageSmartCrop(body: types.ImageSmartCropBodyParam): Promise<FetchResponse<200, types.ImageSmartCropResponse200>>;
    /**
     * Whether you're adding a custom watermark, layering in a texture,  or composing
     * multi-image layouts for eCommerce or social media,  Blend service turns simple images
     * into sophisticated visuals with just one call.
     * This endpoint lets you seamlessly combine a base image with another visual layer -  like
     * an overlay, mask, or logo - while giving you full control over how the two interact.
     * Think of it as your virtual creative layer engine: the same power you'd expect from a
     * professional design tool,  now embedded into your workflow or platform.
     * No need for manual edits or complex graphic design tools.  With the blend API, your app
     * or service can automate visually rich output that's both fast and fully customizable.
     *
     * @summary Blending
     * @throws FetchError<400, types.ImageBlendResponse400> Bad Request
     * @throws FetchError<401, types.ImageBlendResponse401> Unauthorized
     * @throws FetchError<402, types.ImageBlendResponse402> Payment Required
     * @throws FetchError<403, types.ImageBlendResponse403> Forbidden
     * @throws FetchError<404, types.ImageBlendResponse404> Not Found
     * @throws FetchError<405, types.ImageBlendResponse405> Method Not Allowed
     * @throws FetchError<413, types.ImageBlendResponse413> Request Entity Too Large
     * @throws FetchError<415, types.ImageBlendResponse415> Unsupported Media Type
     * @throws FetchError<422, types.ImageBlendResponse422> Unprocessable Entity
     * @throws FetchError<429, types.ImageBlendResponse429> Too Many Requests
     * @throws FetchError<431, types.ImageBlendResponse431> Request Header Fields Too Large
     * @throws FetchError<500, types.ImageBlendResponse500> Internal Server Error
     * @throws FetchError<503, types.ImageBlendResponse503> Service Unavailable
     */
    imageBlend(body?: types.ImageBlendBodyParam): Promise<FetchResponse<200, types.ImageBlendResponse200>>;
    /**
     * Zoom your images with 1-75 scale factors.
     *
     * @summary Zoom
     * @throws FetchError<400, types.ImageZoomResponse400> Bad Request
     * @throws FetchError<401, types.ImageZoomResponse401> Unauthorized
     * @throws FetchError<402, types.ImageZoomResponse402> Payment Required
     * @throws FetchError<403, types.ImageZoomResponse403> Forbidden
     * @throws FetchError<404, types.ImageZoomResponse404> Not Found
     * @throws FetchError<405, types.ImageZoomResponse405> Method Not Allowed
     * @throws FetchError<413, types.ImageZoomResponse413> Request Entity Too Large
     * @throws FetchError<415, types.ImageZoomResponse415> Unsupported Media Type
     * @throws FetchError<422, types.ImageZoomResponse422> Unprocessable Entity
     * @throws FetchError<429, types.ImageZoomResponse429> Too Many Requests
     * @throws FetchError<431, types.ImageZoomResponse431> Request Header Fields Too Large
     * @throws FetchError<500, types.ImageZoomResponse500> Internal Server Error
     * @throws FetchError<503, types.ImageZoomResponse503> Service Unavailable
     */
    imageZoom(body: types.ImageZoomBodyParam): Promise<FetchResponse<200, types.ImageZoomResponse200>>;
    /**
     * Performs multi-matting segmentation on the input image, identifying and isolating
     * specific classes like hair, clothes, or sky.
     *
     * @summary Image Segmentation
     * @throws FetchError<400, types.ImageSegmentationResponse400> Bad Request
     * @throws FetchError<401, types.ImageSegmentationResponse401> Unauthorized
     * @throws FetchError<402, types.ImageSegmentationResponse402> Payment Required
     * @throws FetchError<403, types.ImageSegmentationResponse403> Forbidden
     * @throws FetchError<404, types.ImageSegmentationResponse404> Not Found
     * @throws FetchError<405, types.ImageSegmentationResponse405> Method Not Allowed
     * @throws FetchError<413, types.ImageSegmentationResponse413> Request Entity Too Large
     * @throws FetchError<415, types.ImageSegmentationResponse415> Unsupported Media Type
     * @throws FetchError<422, types.ImageSegmentationResponse422> Unprocessable Entity
     * @throws FetchError<429, types.ImageSegmentationResponse429> Too Many Requests
     * @throws FetchError<431, types.ImageSegmentationResponse431> Request Header Fields Too Large
     * @throws FetchError<500, types.ImageSegmentationResponse500> Internal Server Error
     * @throws FetchError<503, types.ImageSegmentationResponse503> Service Unavailable
     */
    imageSegmentation(body: types.ImageSegmentationBodyParam): Promise<FetchResponse<200, types.ImageSegmentationResponse200>>;
    /**
     * This tagging service analyzes the image and suggests hashtags that are relevant to the
     * content.
     *
     * @summary Image Tagging
     * @throws FetchError<400, types.ImageTaggingResponse400> Bad Request
     * @throws FetchError<401, types.ImageTaggingResponse401> Unauthorized
     * @throws FetchError<402, types.ImageTaggingResponse402> Payment Required
     * @throws FetchError<403, types.ImageTaggingResponse403> Forbidden
     * @throws FetchError<404, types.ImageTaggingResponse404> Not Found
     * @throws FetchError<405, types.ImageTaggingResponse405> Method Not Allowed
     * @throws FetchError<413, types.ImageTaggingResponse413> Request Entity Too Large
     * @throws FetchError<415, types.ImageTaggingResponse415> Unsupported Media Type
     * @throws FetchError<422, types.ImageTaggingResponse422> Unprocessable Entity
     * @throws FetchError<429, types.ImageTaggingResponse429> Too Many Requests
     * @throws FetchError<431, types.ImageTaggingResponse431> Request Header Fields Too Large
     * @throws FetchError<500, types.ImageTaggingResponse500> Internal Server Error
     * @throws FetchError<503, types.ImageTaggingResponse503> Service Unavailable
     */
    imageTagging(body?: types.ImageTaggingBodyParam): Promise<FetchResponse<200, types.ImageTaggingResponse200>>;
    /**
     * The image *Describer* service helps generate a detailed text description for the
     * provided image (image2text).
     *
     * @summary Describe Image
     * @throws FetchError<400, types.ImageDescriberResponse400> Bad Request
     * @throws FetchError<401, types.ImageDescriberResponse401> Unauthorized
     * @throws FetchError<402, types.ImageDescriberResponse402> Payment Required
     * @throws FetchError<403, types.ImageDescriberResponse403> Forbidden
     * @throws FetchError<404, types.ImageDescriberResponse404> Not Found
     * @throws FetchError<405, types.ImageDescriberResponse405> Method Not Allowed
     * @throws FetchError<413, types.ImageDescriberResponse413> Request Entity Too Large
     * @throws FetchError<415, types.ImageDescriberResponse415> Unsupported Media Type
     * @throws FetchError<422, types.ImageDescriberResponse422> Unprocessable Entity
     * @throws FetchError<429, types.ImageDescriberResponse429> Too Many Requests
     * @throws FetchError<431, types.ImageDescriberResponse431> Request Header Fields Too Large
     * @throws FetchError<500, types.ImageDescriberResponse500> Internal Server Error
     * @throws FetchError<503, types.ImageDescriberResponse503> Service Unavailable
     */
    imageDescriber(body?: types.ImageDescriberBodyParam): Promise<FetchResponse<200, types.ImageDescriberResponse200>>;
    /**
     * The car image *Classifier* service categorizes all provided images. The supported
     * categories are exterior, interior, engine, undercarriage, other.
     * It is mandatory that the provided input image is a car image. If the image is not a car
     * image, the service will not generate an error, and the result may not be relevant.
     *
     * @summary Classify the Car Image
     * @throws FetchError<400, types.ImageCarsClassifierResponse400> Bad Request
     * @throws FetchError<401, types.ImageCarsClassifierResponse401> Unauthorized
     * @throws FetchError<402, types.ImageCarsClassifierResponse402> Payment Required
     * @throws FetchError<403, types.ImageCarsClassifierResponse403> Forbidden
     * @throws FetchError<404, types.ImageCarsClassifierResponse404> Not Found
     * @throws FetchError<405, types.ImageCarsClassifierResponse405> Method Not Allowed
     * @throws FetchError<413, types.ImageCarsClassifierResponse413> Request Entity Too Large
     * @throws FetchError<415, types.ImageCarsClassifierResponse415> Unsupported Media Type
     * @throws FetchError<422, types.ImageCarsClassifierResponse422> Unprocessable Entity
     * @throws FetchError<429, types.ImageCarsClassifierResponse429> Too Many Requests
     * @throws FetchError<431, types.ImageCarsClassifierResponse431> Request Header Fields Too Large
     * @throws FetchError<500, types.ImageCarsClassifierResponse500> Internal Server Error
     * @throws FetchError<503, types.ImageCarsClassifierResponse503> Service Unavailable
     */
    imageCarsClassifier(body?: types.ImageCarsClassifierBodyParam): Promise<FetchResponse<200, types.ImageCarsClassifierResponse200>>;
    /**
     * Extract the key colors from an image to understand its visual style and palette.
     * The service analyzes an image and returns up to five prominent colors, including
     * dominant foreground and background tones.
     *
     * @summary Extract Image Colors
     * @throws FetchError<400, types.ImageExtractColorsResponse400> Bad Request
     * @throws FetchError<401, types.ImageExtractColorsResponse401> Unauthorized
     * @throws FetchError<402, types.ImageExtractColorsResponse402> Payment Required
     * @throws FetchError<403, types.ImageExtractColorsResponse403> Forbidden
     * @throws FetchError<404, types.ImageExtractColorsResponse404> Not Found
     * @throws FetchError<405, types.ImageExtractColorsResponse405> Method Not Allowed
     * @throws FetchError<413, types.ImageExtractColorsResponse413> Request Entity Too Large
     * @throws FetchError<415, types.ImageExtractColorsResponse415> Unsupported Media Type
     * @throws FetchError<422, types.ImageExtractColorsResponse422> Unprocessable Entity
     * @throws FetchError<429, types.ImageExtractColorsResponse429> Too Many Requests
     * @throws FetchError<431, types.ImageExtractColorsResponse431> Request Header Fields Too Large
     * @throws FetchError<500, types.ImageExtractColorsResponse500> Internal Server Error
     * @throws FetchError<503, types.ImageExtractColorsResponse503> Service Unavailable
     */
    imageExtractColors(body?: types.ImageExtractColorsBodyParam): Promise<FetchResponse<200, types.ImageExtractColorsResponse200>>;
}
declare const createSDK: SDK;
export default createSDK;
