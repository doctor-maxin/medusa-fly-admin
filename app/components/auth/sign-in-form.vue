<template>
    <div class="m-4 flex w-full max-w-70 flex-col items-center">
        <div class="mb-4 flex flex-col items-center">
            <h1 class="font-sans font-medium h1-core">Добро пожаловать</h1>
            <p
                class="font-normal font-sans txt-small text-ui-fg-subtle text-center"
            >
                Войдите для получения доступа
            </p>
        </div>

        <div class="flex w-full flex-col gap-y-3">
            <form class="flex w-full flex-col gap-y-6">
                <div class="flex flex-col gap-y-1">
                    <UiInput placeholder="Email" />
                    <UiInput placeholder="Password" />
                </div>
            </form>
        </div>
    </div>
</template>
