<script setup lang="ts">
defineProps<{
    placeholder?: string;
}>();
</script>
<template>
    <label class="relative">
        <input
            :placeholder="placeholder"
            class="caret-ui-fg-base hover:bg-ui-bg-field-hover shadow-borders-base placeholder-ui-fg-muted text-ui-fg-base transition-fg relative w-full appearance-none rounded-md outline-none focus-visible:shadow-borders-interactive-with-active disabled:text-ui-fg-disabled disabled:!bg-ui-bg-disabled disabled:placeholder-ui-fg-disabled disabled:cursor-not-allowed aria-[invalid=true]:!shadow-borders-error invalid:!shadow-borders-error [&::--webkit-search-cancel-button]:hidden [&::-webkit-search-cancel-button]:hidden [&::-webkit-search-decoration]:hidden txt-compact-small h-8 px-2 py-1.5 bg-ui-bg-field-component"
        />

        <div
            class="absolute bottom-0 right-0 flex items-center justify-center border-l h-8 w-8"
        >
            <button
                class="text-ui-fg-muted hover:text-ui-fg-base focus-visible:text-ui-fg-base focus-visible:shadow-borders-interactive-w-focus active:text-ui-fg-base h-fit w-fit rounded-sm outline-none transition-all"
                type="button"
            >
                <span class="sr-only">Hide password</span>
                <Icon name="local:eye" />
            </button>
        </div>
    </label>
</template>
